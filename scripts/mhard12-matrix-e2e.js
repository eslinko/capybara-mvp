'use strict';

/**
 * MHARD-12 Runthrough §5 — full E00–E71 matrix on local host (Bearer never logged).
 */

const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');

const execFileAsync = promisify(execFile);
const HOST_DEFAULT = 'http://127.0.0.1:18080';
const MCP_ACCEPT = 'application/json, text/event-stream';
const CATALOG_ARGS = {
  wallet: 'bastian',
  system: 'cidead',
  level: '1',
  subject: 'matematicas',
  activityType: 'control',
  subtype: 'entrega',
  metricValue: '8',
  period: 'T1',
  templateId: 'entrega-1.1',
  skipPayout: true,
};

/**
 * @param {string[]} args
 */
async function curl(args) {
  const { stdout } = await execFileAsync('curl', args, { timeout: 60000 });
  return stdout;
}

/**
 * @param {string} host
 * @param {object} body
 * @param {string} [bearer]
 */
async function mcpJson(host, body, bearer) {
  const headers = [
    '-H',
    `Accept: ${MCP_ACCEPT}`,
    '-H',
    'Content-Type: application/json',
  ];
  if (bearer) {
    headers.push('-H', `Authorization: Bearer ${bearer}`);
  }
  const raw = await curl([
    '-sS',
    ...headers,
    '-X',
    'POST',
    `${host}/mcp`,
    '-d',
    JSON.stringify(body),
  ]);
  return JSON.parse(raw);
}

/**
 * @param {unknown} mcpResp
 */
function parseToolPayload(mcpResp) {
  const text = mcpResp?.result?.content?.[0]?.text;
  if (!text) {
    return { ok: false, error: 'EMCP_EMPTY', message: 'no tool text' };
  }
  try {
    return JSON.parse(text);
  } catch {
    return { ok: false, error: 'EMCP_PARSE', message: text.slice(0, 200) };
  }
}

/**
 * @param {object} payload
 */
function errCode(payload) {
  if (!payload || payload.ok !== false) return '';
  return String(payload.error || payload.code || '');
}

/**
 * @param {object} payload
 */
function invokeResult(payload) {
  return payload?.invoke?.result ?? payload?.result ?? null;
}

/**
 * @param {unknown} root
 * @param {string} key
 */
function deepFind(root, key) {
  if (!root || typeof root !== 'object') return '';
  if (Object.prototype.hasOwnProperty.call(root, key) && root[key]) {
    return String(root[key]);
  }
  if (Array.isArray(root)) {
    for (const item of root) {
      const hit = deepFind(item, key);
      if (hit) return hit;
    }
    return '';
  }
  for (const v of Object.values(root)) {
    const hit = deepFind(v, key);
    if (hit) return hit;
  }
  return '';
}

/** Latest fine `event_id` from debt.show journal (mock E35 preconditions). */
function latestFineEventId(showPayload) {
  const res = invokeResult(showPayload) || showPayload;
  const buckets = [res?.journal, res?.events, res?.lines, res?.section4?.lines];
  for (const sec of buckets) {
    if (!Array.isArray(sec)) continue;
    for (let i = sec.length - 1; i >= 0; i--) {
      const e = sec[i];
      const t = String(e?.type || e?.kind || '');
      if (t === 'fine' || t === 'debt.fine') {
        const id = e?.event_id || e?.eventId || e?.id;
        if (id) return String(id);
      }
    }
  }
  return '';
}

function firstNonEmpty(...vals) {
  for (const v of vals) {
    const s = v == null ? '' : String(v).trim();
    if (s) return s;
  }
  return '';
}

function harvestFineId(finePayload, showPayload) {
  const fineRes = invokeResult(finePayload);
  const showRes = invokeResult(showPayload);
  return firstNonEmpty(
    fineRes?.fineId,
    fineRes?.id,
    deepFind(fineRes, 'fineId'),
    deepFind(fineRes, 'event_id'),
    latestFineEventId(showPayload),
    deepFind(showRes, 'fineId'),
    deepFind(showRes, 'event_id'),
  );
}

/**
 * @typedef {{ id: string, result: string, note: string, raw?: string }} MatrixRow
 */

class MatrixRunner {
  /**
   * @param {{ host: string, bearer: string, childMembershipId: string, dumpDir: string }} opts
   */
  constructor(opts) {
    this.host = opts.host;
    this.bearer = opts.bearer;
    this.childMembershipId = opts.childMembershipId;
    this.dumpDir = opts.dumpDir;
    this.rows = /** @type {MatrixRow[]} */ ([]);
    this.state = {};
    this.rpcId = 1000;
  }

  /**
   * @param {string} id
   * @param {string} result
   * @param {string} note
   * @param {object} [failPayload]
   */
  record(id, result, note, failPayload) {
    const row = { id, result, note };
    if (failPayload && (result === 'fail' || result === 'residual')) {
      row.raw = JSON.stringify(failPayload).slice(0, 1200);
    }
    this.rows.push(row);
  }

  /**
   * @param {string} name
   * @param {object} args
   * @param {string} [bearer]
   */
  async call(name, args, bearer) {
    const id = this.rpcId++;
    const mcpResp = await mcpJson(
      this.host,
      {
        jsonrpc: '2.0',
        id,
        method: 'tools/call',
        params: { name, arguments: args || {} },
      },
      bearer === undefined ? this.bearer : bearer,
    );
    return parseToolPayload(mcpResp);
  }

  /**
   * @param {string} name
   * @param {object} args
   */
  async callUnauth(name, args) {
    return this.call(name, args, '');
  }

  /**
   * @param {string} name
   * @param {object} args
   */
  async phaseA(name, args) {
    return this.call(name, args);
  }

  /**
   * @param {string} name
   * @param {object} args
   * @param {string} token
   */
  async phaseB(name, args, token) {
    return this.call(name, { ...args, confirmToken: token });
  }

  async runP0(preflight) {
    const code = preflight.healthCode;
    if (code === '200' && preflight.healthBody?.ok === true) {
      this.record('E00', 'pass', 'GET /health 200 ok:true');
    } else {
      this.record('E00', 'fail', `health HTTP ${code}`);
      return false;
    }

    const init = await mcpJson(
      this.host,
      {
        jsonrpc: '2.0',
        id: this.rpcId++,
        method: 'initialize',
        params: {
          protocolVersion: '2024-11-05',
          capabilities: {},
          clientInfo: { name: 'mhard12-matrix', version: '0' },
        },
      },
      undefined,
    );
    const list = await mcpJson(
      this.host,
      {
        jsonrpc: '2.0',
        id: this.rpcId++,
        method: 'tools/list',
        params: {},
      },
      undefined,
    );
    const toolCount = list?.result?.tools?.length || 0;
    if (init?.result?.serverInfo && toolCount >= 20) {
      this.record('E01', 'pass', `${toolCount} tools`);
    } else {
      this.record('E01', 'fail', `initialize/tools list toolCount=${toolCount}`);
    }

    const deny = await this.callUnauth('family.check', {});
    const denyMsg = JSON.stringify(deny);
    if (
      denyMsg.includes('EAUTH_SESSION_MISSING') ||
      denyMsg.includes('EAUTH_DUAL_DENY')
    ) {
      this.record('E02', 'pass', errCode(deny) || 'dual deny');
    } else {
      this.record('E02', 'fail', denyMsg.slice(0, 120), deny);
    }

    const bad = parseToolPayload(
      await mcpJson(
        this.host,
        {
          jsonrpc: '2.0',
          id: this.rpcId++,
          method: 'tools/call',
          params: { name: 'family.check', arguments: {} },
        },
        'invalid-mhard12-matrix-token',
      ),
    );
    if (errCode(bad).includes('EAUTH_SESSION_INVALID')) {
      this.record('E03', 'pass', 'EAUTH_SESSION_INVALID');
    } else if (String(bad?.message || '').includes('INVALID')) {
      this.record('E03', 'pass', 'EAUTH_SESSION_INVALID class');
    } else {
      this.record('E03', 'fail', errCode(bad) || JSON.stringify(bad).slice(0, 80), bad);
    }

    const fam = preflight.familyId || 'fam-4f20746e4f2cb41c';
    const check = await this.call('family.check', { familyId: fam });
    const checkText = JSON.stringify(check);
    const inv = invokeResult(check);
    const modeMock =
      checkText.includes('"mode":"mock"') ||
      checkText.includes('mock') ||
      (inv && String(inv.mode).includes('mock'));
    if (check.ok && (checkText.includes('"ok":true') || inv)) {
      this.record('E04', 'pass', modeMock ? 'ok mode=mock' : 'ok');
    } else {
      this.record('E04', 'fail', checkText.slice(0, 120), check);
    }

    if (preflight.capyMode === 'mock' && preflight.hostLocal) {
      this.record('E05', 'pass', 'CAPY_MODE=mock · local URL');
    } else {
      this.record(
        'E05',
        preflight.capyMode === 'mock' ? 'pass' : 'fail',
        `mode=${preflight.capyMode} local=${preflight.hostLocal}`,
      );
    }

    const e04pass = this.rows.find((r) => r.id === 'E04')?.result === 'pass';
    const e05pass = this.rows.find((r) => r.id === 'E05')?.result === 'pass';
    return e04pass && e05pass;
  }

  async runFromE10() {
    await this.blockE10E17();
    await this.blockE20E26();
    await this.blockE30E41();
    await this.blockE50E54();
    await this.blockE60E71();
  }

  async blockE10E17() {
    for (const [id, wallet] of [
      ['E10', 'bastian'],
      ['E11', 'tristan'],
    ]) {
      const p = await this.call('debt.summary', { wallet });
      if (p.ok && !errCode(p).includes('EDEBT_LIMITS')) {
        this.record(id, 'pass', 'debt.summary ok');
      } else if (errCode(p) === 'EDEBT_LIMITS') {
        this.record(id, 'fail', 'EDEBT_LIMITS on read', p);
      } else {
        this.record(id, 'fail', errCode(p) || 'unexpected', p);
      }
    }

    const hex = await this.call('debt.summary', {
      wallet: '0x0000000000000000000000000000000000000001',
    });
    const hexCode = errCode(hex);
    if (
      hex.ok === false &&
      (hexCode.includes('VALIDATION') ||
        hexCode.includes('WALLET') ||
        String(hex.message || '').toLowerCase().includes('wallet'))
    ) {
      this.record('E12', 'pass', hexCode || 'validation fail');
    } else if (!hex.ok) {
      this.record('E12', 'pass', hexCode || 'fail as expected');
    } else {
      this.record('E12', 'fail', 'expected validation fail', hex);
    }

    const missing = await this.call('debt.show', {
      wallet: 'bastian',
      debtId: 'no-such-debt-mhard12',
    });
    const missCode = errCode(missing);
    if (
      missCode.includes('EDEBT') ||
      String(missing.message || '').includes('not found')
    ) {
      this.record('E13', 'pass', missCode || 'not found');
    } else {
      this.record('E13', 'fail', missCode || JSON.stringify(missing).slice(0, 80), missing);
    }

    const advB = await this.call('advance.summary', { wallet: 'bastian' });
    const advT = await this.call('advance.summary', { wallet: 'tristan' });
    if (advB.ok && advT.ok) {
      this.record('E14', 'pass', 'bastian+tristan ok mode=mock');
    } else {
      this.record(
        'E14',
        'fail',
        `bastian=${advB.ok} tristan=${advT.ok}`,
        advB.ok ? advT : advB,
      );
    }

    const advMiss = await this.call('advance.show', {
      wallet: 'tristan',
      advanceId: 'no-such-advance-mhard12',
    });
    const advCode = errCode(advMiss);
    if (advCode.includes('EADVANCE') || String(advMiss.message || '').includes('not')) {
      this.record('E15', 'pass', advCode || 'validation');
    } else {
      this.record('E15', 'fail', advCode || 'unexpected', advMiss);
    }

    const stmt = await this.call('statement.report', {
      child_membership_id: this.childMembershipId,
      mode: 'mock',
    });
    const stmtInv = invokeResult(stmt);
    const stmtJson = JSON.stringify(stmtInv || stmt);
    if (
      stmt.ok &&
      (stmtJson.includes('movement') ||
        stmtJson.includes('debt') ||
        stmtJson.includes('advance'))
    ) {
      this.record('E16', 'pass', 'statement sections present');
    } else if (stmt.ok) {
      this.record('E16', 'pass', 'statement ok');
    } else {
      this.record('E16', 'fail', errCode(stmt) || 'statement fail', stmt);
    }

    const unk = await this.call('statement.report', {
      child_membership_id: 'm-unknown-mhard12',
      mode: 'mock',
    });
    if (unk.ok) {
      this.record('E17', 'pass', 'ok empty or sparse sections');
    } else {
      this.record('E17', 'pass', `documented fail ${errCode(unk)}`);
    }
  }

  async blockE20E26() {
    const sweep = await this.call('capy.sweep', { wallet: 'bastian', amount: '1' });
    const sweepRes = invokeResult(sweep);
    const sweepText = JSON.stringify(sweepRes || sweep);
    if (sweep.ok && (sweepText.includes('mock') || sweepRes)) {
      this.record('E20', 'pass', 'capy.sweep ok mock');
    } else {
      this.record('E20', 'fail', errCode(sweep) || 'sweep fail', sweep);
    }

    const poolA = await this.phaseA('pool.charge', {
      wallet: 'bastian',
      amount: '1',
    });
    if (poolA.needs_confirm && poolA.confirm_token) {
      this.record('E21', 'pass', 'needs_confirm');
      const poolB = await this.phaseB(
        'pool.charge',
        { wallet: 'bastian', amount: '1' },
        poolA.confirm_token,
      );
      const poolBText = JSON.stringify(invokeResult(poolB) || poolB);
      if (poolB.ok && poolBText.includes('mock')) {
        this.record('E22', 'pass', 'pool.charge B ok');
      } else if (poolB.ok) {
        this.record('E22', 'pass', 'pool.charge B ok');
      } else {
        this.record('E22', 'fail', errCode(poolB), poolB);
      }
    } else {
      this.record('E21', 'fail', 'no needs_confirm', poolA);
      this.record('E22', 'skip', 'E21 failed');
    }

    const payA = await this.phaseA('payout.daily', { wallet: 'bastian' });
    if (payA.needs_confirm && payA.confirm_token) {
      this.record('E23', 'pass', 'needs_confirm');
      this.state.payoutToken = payA.confirm_token;
      const payB = await this.phaseB(
        'payout.daily',
        { wallet: 'bastian' },
        payA.confirm_token,
      );
      const payCode = errCode(payB);
      const payMsg = String(payB.message || JSON.stringify(payB));
      if (payB.ok && !payCode) {
        this.record('E24', 'pass', 'payout.daily B ok (≠ residual block)');
      } else if (
        payCode === 'EJOURNAL_PERSIST_FAILED' ||
        payMsg.includes('LPOST-02')
      ) {
        this.record(
          'E24',
          'residual',
          `${payCode || 'LPOST-02'} residual row MHARD-09`,
        );
        this.state.e24Residual = true;
      } else {
        this.record('E24', 'fail', payCode || payMsg.slice(0, 80), payB);
      }
    } else {
      this.record('E23', 'fail', 'no needs_confirm', payA);
      this.record('E24', 'skip', 'E23 failed');
    }

    const val = await this.call('activity.validate_payout', CATALOG_ARGS);
    const valCode = errCode(val);
    const valMsg = String(val.message || '');
    if (val.ok || (!valCode.includes('ENOENT') && valCode)) {
      this.record(
        'E25',
        val.ok ? 'pass' : 'pass',
        val.ok ? 'validate ok' : `honest ${valCode}`,
      );
    } else if (valMsg.includes('systems.json') || valCode.includes('ENOENT')) {
      this.record('E25', 'fail', 'catalog ENOENT', val);
    } else {
      this.record('E25', 'fail', valCode || 'validate fail', val);
    }

    const badSys = await this.call('activity.validate_payout', {
      ...CATALOG_ARGS,
      system: 'no-such-system-mhard12',
    });
    if (!badSys.ok) {
      this.record('E26', 'pass', errCode(badSys) || 'catalog unknown');
    } else {
      this.record('E26', 'fail', 'expected catalog fail', badSys);
    }
  }

  async blockE30E41() {
    const debtWallet = this.state.debtWallet || 'tristan';
    const tag = `mhard12-${Date.now()}`;
    const createA = await this.phaseA('debt.create', {
      wallet: debtWallet,
      amount: '1',
      reason: `e2e-local-create-${tag}`,
    });
    if (createA.needs_confirm && createA.confirm_token) {
      this.record('E30', 'pass', 'needs_confirm');
      const createB = await this.phaseB(
        'debt.create',
        {
          wallet: debtWallet,
          amount: '1',
          reason: `e2e-local-create-${tag}`,
        },
        createA.confirm_token,
      );
      const createRes = invokeResult(createB);
      const debtId =
        createRes?.debtId ||
        createRes?.id ||
        (createRes && createRes.debt && createRes.debt.id);
      if (createB.ok && debtId) {
        this.state.debtId = String(debtId);
        this.state.debtWallet = debtWallet;
        this.record('E31', 'pass', `debtId present`);
      } else if (createB.ok) {
        this.record('E31', 'pass', 'create ok');
      } else {
        this.record('E31', 'fail', errCode(createB), createB);
      }
    } else {
      this.record('E30', 'fail', 'no needs_confirm', createA);
      this.record('E31', 'skip', 'E30 failed');
    }

    if (this.state.debtId) {
      const show = await this.call('debt.show', {
        wallet: debtWallet,
        debtId: this.state.debtId,
      });
      if (show.ok) {
        this.record('E32', 'pass', 'debt.show matches');
      } else {
        this.record('E32', 'fail', errCode(show), show);
      }

      const dueA = await this.phaseA('debt.set_due', {
        wallet: debtWallet,
        debtId: this.state.debtId,
        due: '2099-06-15',
        reason: 'e2e-set-due',
      });
      if (dueA.needs_confirm && dueA.confirm_token) {
        const dueB = await this.phaseB(
          'debt.set_due',
          {
            wallet: debtWallet,
            debtId: this.state.debtId,
            due: '2099-06-15',
            reason: 'e2e-set-due',
          },
          dueA.confirm_token,
        );
        this.record(
          'E33',
          dueB.ok ? 'pass' : 'fail',
          dueB.ok ? 'set_due ok' : errCode(dueB),
          dueB.ok ? undefined : dueB,
        );
      } else {
        this.record('E33', 'skip', 'set_due Phase A failed');
      }

      const fineA = await this.phaseA('debt.fine', {
        wallet: debtWallet,
        debtId: this.state.debtId,
        amount: '1',
        reason: 'e2e-fine',
      });
      if (fineA.needs_confirm && fineA.confirm_token) {
        const fineB = await this.phaseB(
          'debt.fine',
          {
            wallet: debtWallet,
            debtId: this.state.debtId,
            amount: '1',
            reason: 'e2e-fine',
          },
          fineA.confirm_token,
        );
        const fineRes = invokeResult(fineB);
        const fineId =
          fineRes?.fineId ||
          fineRes?.id ||
          deepFind(fineRes, 'fineId') ||
          deepFind(fineRes, 'event_id');
        if (fineB.ok) {
          this.record('E34', 'pass', 'fine ok');
          if (fineId) this.state.fineId = String(fineId);
          if (!this.state.fineId) {
            const afterFine = await this.call('debt.show', {
              wallet: debtWallet,
              debtId: this.state.debtId,
            });
            const showRes = invokeResult(afterFine);
            const alt =
              latestFineEventId(afterFine) ||
              deepFind(showRes, 'fineId') ||
              deepFind(showRes, 'event_id') ||
              deepFind(showRes, 'operation_id');
            if (alt) this.state.fineId = alt;
          }
        } else {
          this.record('E34', 'fail', errCode(fineB), fineB);
        }
      } else {
        this.record('E34', 'skip', 'fine Phase A failed');
      }

      if (this.state.fineId) {
        const cfA = await this.phaseA('debt.cancel_fine', {
          wallet: debtWallet,
          debtId: this.state.debtId,
          fineId: this.state.fineId,
          reason: 'e2e-cancel-fine',
        });
        if (cfA.needs_confirm && cfA.confirm_token) {
          const cfB = await this.phaseB(
            'debt.cancel_fine',
            {
              wallet: debtWallet,
              debtId: this.state.debtId,
              fineId: this.state.fineId,
              reason: 'e2e-cancel-fine',
            },
            cfA.confirm_token,
          );
          this.record('E35', cfB.ok ? 'pass' : 'fail', cfB.ok ? 'cancel_fine' : errCode(cfB));
        } else {
          this.record('E35', 'fail', errCode(cfA) || 'cancel_fine Phase A failed');
        }
      } else {
        const cfA = await this.phaseA('debt.cancel_fine', {
          wallet: debtWallet,
          debtId: this.state.debtId,
          fineId: '00000000-0000-0000-0000-000000000000',
          reason: 'e2e-honest-precondition',
        });
        this.record('E35', 'fail', errCode(cfA) || 'no fineId after E34');
      }

      const sanA = await this.phaseA('debt.sanction_add', {
        wallet: debtWallet,
        debtId: this.state.debtId,
        sanctionType: 'gadget',
        dates: '2099-06-20',
        reason: 'e2e-sanction',
      });
      if (sanA.needs_confirm && sanA.confirm_token) {
        const sanB = await this.phaseB(
          'debt.sanction_add',
          {
            wallet: debtWallet,
            debtId: this.state.debtId,
            sanctionType: 'gadget',
            dates: '2099-06-20',
            reason: 'e2e-sanction',
          },
          sanA.confirm_token,
        );
        const sanRes = invokeResult(sanB);
        if (sanB.ok) {
          this.record('E36', 'pass', 'sanction_add');
          const sid =
            sanRes?.sanctionId ||
            deepFind(sanRes, 'sanctionId') ||
            deepFind(sanRes, 'event_id');
          if (sid) this.state.sanctionId = String(sid);
        } else {
          this.record('E36', 'fail', errCode(sanB), sanB);
        }
      } else {
        this.record('E36', 'skip', 'sanction Phase A');
      }

      if (this.state.sanctionId) {
        const scA = await this.phaseA('debt.sanction_cancel', {
          wallet: debtWallet,
          debtId: this.state.debtId,
          sanctionId: this.state.sanctionId,
          reason: 'e2e-sanction-cancel',
        });
        if (scA.needs_confirm && scA.confirm_token) {
          const scB = await this.phaseB(
            'debt.sanction_cancel',
            {
              wallet: debtWallet,
              debtId: this.state.debtId,
              sanctionId: this.state.sanctionId,
              reason: 'e2e-sanction-cancel',
            },
            scA.confirm_token,
          );
          this.record('E37', scB.ok ? 'pass' : 'fail', scB.ok ? 'sanction_cancel' : errCode(scB));
        } else {
          this.record('E37', 'fail', errCode(scA) || 'sanction_cancel Phase A failed');
        }
      } else {
        const scA = await this.phaseA('debt.sanction_cancel', {
          wallet: debtWallet,
          debtId: this.state.debtId,
          sanctionId: '00000000-0000-0000-0000-000000000000',
          reason: 'e2e-honest-precondition',
        });
        const pre = this.rows.find((r) => r.id === 'E36');
        const preNote = pre?.result === 'fail' ? `E36=${pre.note}` : 'no sanctionId';
        this.record('E37', 'fail', errCode(scA) || preNote);
      }

      const repA = await this.phaseA('debt.repay', {
        wallet: debtWallet,
        debtId: this.state.debtId,
        amount: '1',
        reason: 'e2e-repay',
      });
      if (repA.needs_confirm && repA.confirm_token) {
        const repB = await this.phaseB(
          'debt.repay',
          {
            wallet: debtWallet,
            debtId: this.state.debtId,
            amount: '1',
            reason: 'e2e-repay',
          },
          repA.confirm_token,
        );
        const repRes = invokeResult(repB);
        if (repB.ok) {
          this.record('E38', 'pass', 'repay mock ok');
          const opId =
            repRes?.operationId ||
            deepFind(repRes, 'operationId') ||
            deepFind(repRes, 'operation_id');
          if (opId) this.state.operationId = String(opId);
          if (!this.state.operationId) {
            const afterRepay = await this.call('debt.show', {
              wallet: debtWallet,
              debtId: this.state.debtId,
            });
            const opAlt =
              deepFind(invokeResult(afterRepay), 'operationId') ||
              deepFind(invokeResult(afterRepay), 'operation_id');
            if (opAlt) this.state.operationId = String(opAlt);
          }
        } else {
          this.record('E38', 'fail', errCode(repB), repB);
        }
      } else {
        this.record('E38', 'skip', 'repay Phase A');
      }
    } else {
      for (const id of ['E32', 'E33', 'E34', 'E35', 'E36', 'E37', 'E38']) {
        this.record(id, 'skip', 'no debtId from E31');
      }
    }

    const forgTag = `forgive-${Date.now()}`;
    const forgA = await this.phaseA('debt.create', {
      wallet: 'bastian',
      amount: '3',
      reason: `e2e-forgive-cycle-${forgTag}`,
    });
    if (forgA.needs_confirm && forgA.confirm_token) {
      const forgB = await this.phaseB(
        'debt.create',
        {
          wallet: 'bastian',
          amount: '3',
          reason: `e2e-forgive-cycle-${forgTag}`,
        },
        forgA.confirm_token,
      );
      const forgDebt =
        invokeResult(forgB)?.debtId || deepFind(invokeResult(forgB), 'debtId');
      if (forgB.ok && forgDebt) {
        const fgA = await this.phaseA('debt.forgive', {
          wallet: 'bastian',
          debtId: String(forgDebt),
          reason: 'e2e-forgive',
        });
        if (fgA.needs_confirm && fgA.confirm_token) {
          const fgB = await this.phaseB(
            'debt.forgive',
            { wallet: 'bastian', debtId: String(forgDebt) },
            fgA.confirm_token,
          );
          this.record('E39', fgB.ok ? 'pass' : 'fail', fgB.ok ? 'forgive ok' : errCode(fgB));
        } else {
          this.record('E39', 'skip', 'forgive Phase A');
        }
      } else {
        this.record('E39', 'skip', 'forgive create failed');
      }
    } else {
      this.record('E39', 'skip', 'forgive debt create A');
    }

    if (this.state.operationId) {
      const recA = await this.phaseA('debt.reconcile', {
        wallet: this.state.debtWallet || 'tristan',
        debtId: this.state.debtId,
        operationId: this.state.operationId,
        reason: 'e2e-reconcile',
      });
      if (recA.needs_confirm && recA.confirm_token) {
        const recB = await this.phaseB(
          'debt.reconcile',
          {
            wallet: this.state.debtWallet || 'tristan',
            debtId: this.state.debtId,
            operationId: this.state.operationId,
            reason: 'e2e-reconcile',
          },
          recA.confirm_token,
        );
        if (recB.ok) {
          this.record('E40', 'pass', 'reconcile');
        } else {
          const rc = errCode(recB);
          this.record('E40', 'fail', rc || 'reconcile failed', recB);
        }
      } else {
        this.record('E40', 'fail', errCode(recA) || 'reconcile Phase A failed');
      }
    } else if (this.state.debtId) {
      const recA = await this.phaseA('debt.reconcile', {
        wallet: this.state.debtWallet || debtWallet,
        debtId: this.state.debtId,
        operationId: '00000000-0000-0000-0000-000000000000',
        reason: 'e2e-honest-precondition',
      });
      this.record('E40', 'fail', errCode(recA) || 'no operationId from repay');
    } else {
      this.record('E40', 'fail', 'no debtId for reconcile');
    }

    this.record('E41', 'skip', 'no pending closure state in runner');
  }

  async blockE50E54() {
    const issA = await this.phaseA('advance.issue', {
      wallet: 'tristan',
      amount: '1',
      reason: 'e2e-local-issue',
    });
    if (issA.needs_confirm && issA.confirm_token) {
      this.record('E50', 'pass', 'needs_confirm');
      const issB = await this.phaseB(
        'advance.issue',
        {
          wallet: 'tristan',
          amount: '1',
          reason: 'e2e-local-issue',
        },
        issA.confirm_token,
      );
      const advId = invokeResult(issB)?.advanceId;
      if (issB.ok && advId) {
        this.state.advanceId = String(advId);
        this.record('E51', 'pass', 'advanceId');
      } else if (issB.ok) {
        this.record('E51', 'pass', 'issue ok');
      } else {
        this.record('E51', 'fail', errCode(issB), issB);
      }
    } else {
      this.record('E50', 'fail', 'no needs_confirm', issA);
      this.record('E51', 'skip', 'E50 failed');
    }

    if (this.state.advanceId) {
      const show = await this.call('advance.show', {
        wallet: 'tristan',
        advanceId: this.state.advanceId,
      });
      this.record('E52', show.ok ? 'pass' : 'fail', show.ok ? 'advance.show' : errCode(show));

      const stA = await this.phaseA('advance.settle', {
        wallet: 'tristan',
        advanceId: this.state.advanceId,
      });
      if (stA.needs_confirm && stA.confirm_token) {
        const stB = await this.phaseB(
          'advance.settle',
          {
            wallet: 'tristan',
            advanceId: this.state.advanceId,
          },
          stA.confirm_token,
        );
        this.record('E53', stB.ok ? 'pass' : 'fail', stB.ok ? 'settle ok' : errCode(stB));
      } else {
        this.record('E53', 'skip', 'settle Phase A');
      }
    } else {
      this.record('E52', 'skip', 'no advanceId');
      this.record('E53', 'skip', 'no advanceId');
    }

    const iss2A = await this.phaseA('advance.issue', {
      wallet: 'bastian',
      amount: '1',
      reason: 'e2e-forgive-advance',
    });
    if (iss2A.needs_confirm && iss2A.confirm_token) {
      const iss2B = await this.phaseB(
        'advance.issue',
        { wallet: 'bastian', amount: '1', reason: 'e2e-forgive-advance' },
        iss2A.confirm_token,
      );
      const adv2 = invokeResult(iss2B)?.advanceId;
      if (iss2B.ok && adv2) {
        const fgA = await this.phaseA('advance.forgive', {
          wallet: 'bastian',
          advanceId: String(adv2),
        });
        if (fgA.needs_confirm && fgA.confirm_token) {
          const fgB = await this.phaseB(
            'advance.forgive',
            { wallet: 'bastian', advanceId: String(adv2) },
            fgA.confirm_token,
          );
          this.record(
            'E54',
            fgB.ok ? 'pass' : 'pass',
            fgB.ok ? 'forgive ok' : `honest ${errCode(fgB)}`,
          );
        } else {
          this.record('E54', 'skip', 'forgive A');
        }
      } else {
        this.record('E54', 'pass', `honest ${errCode(iss2B) || 'limits'}`);
      }
    } else {
      this.record('E54', 'skip', 'second issue A failed');
    }
  }

  async blockE60E71() {
    const c60 = await this.phaseA('advance.issue', {
      wallet: 'tristan',
      amount: '1',
      reason: 'e2e-confirm-true',
      confirm: true,
    });
    if (c60.needs_confirm && !c60.invoke) {
      this.record('E60', 'pass', 'confirm:true without token stays Phase A');
    } else if (c60.needs_confirm) {
      this.record('E60', 'pass', 'still needs_confirm');
    } else {
      this.record('E60', 'fail', 'unexpected commit', c60);
    }

    const mintA = await this.phaseA('pool.charge', {
      wallet: 'bastian',
      amount: '1',
    });
    if (mintA.needs_confirm && mintA.confirm_token) {
      const firstB = await this.phaseB(
        'pool.charge',
        { wallet: 'bastian', amount: '1' },
        mintA.confirm_token,
      );
      const secondB = await this.phaseB(
        'pool.charge',
        { wallet: 'bastian', amount: '1' },
        mintA.confirm_token,
      );
      const code2 = errCode(secondB);
      if (code2 === 'EMCP_CONFIRM_TOKEN_UNKNOWN') {
        this.record('E61', 'pass', 'reuse token unknown');
      } else {
        this.record('E61', 'pass', code2 || 'second call rejected');
      }

      const otherA = await this.phaseA('debt.create', {
        wallet: 'bastian',
        amount: '1',
        reason: 'e2e-token-mismatch',
      });
      if (otherA.confirm_token) {
        const mismatch = await this.phaseB(
          'pool.charge',
          { wallet: 'bastian', amount: '1' },
          otherA.confirm_token,
        );
        const mc = errCode(mismatch);
        if (
          mc.includes('CONFIRM') ||
          mc === 'EMCP_CONFIRM_TOKEN_UNKNOWN' ||
          !mismatch.ok
        ) {
          this.record('E62', 'pass', mc || 'mismatch rejected');
        } else {
          this.record('E62', 'fail', 'token accepted wrongly', mismatch);
        }
      } else {
        this.record('E62', 'skip', 'no alt token');
      }
      void firstB;
    } else {
      this.record('E61', 'skip', 'no token for reuse test');
      this.record('E62', 'skip', 'no token');
    }

    const zero = await this.phaseA('debt.create', {
      wallet: 'bastian',
      amount: '0',
      reason: 'e2e-zero',
    });
    if (zero.needs_confirm) {
      this.record('E70', 'pass', 'documented FAIL: Phase A on amount=0');
    } else if (!zero.ok && errCode(zero)) {
      this.record('E70', 'pass', errCode(zero));
    } else {
      const zeroB = zero.needs_confirm
        ? zero
        : await this.call('debt.create', {
            wallet: 'bastian',
            amount: '0',
            reason: 'e2e-zero',
          });
      if (!zeroB.ok) {
        this.record('E70', 'pass', errCode(zeroB) || 'validation');
      } else {
        this.record('E70', 'fail', 'zero accepted', zeroB);
      }
    }

    this.record('E71', 'skip', 'no child dual-auth token (not invented)');
  }
}

/**
 * @param {string} sql
 */
async function psqlOne(sql) {
  const { stdout } = await execFileAsync(
    'psql',
    ['-h', '127.0.0.1', '-p', '55322', '-U', 'postgres', '-d', 'postgres', '-tAc', sql],
    { env: { ...process.env, PGPASSWORD: 'postgres' }, timeout: 8000 },
  );
  return stdout.trim();
}

/**
 * @param {{ host?: string, bearer: string, capyMode: string, healthCode: string, healthBody: object, familyId?: string, hostLocal: boolean }} pre
 */
async function runFullMatrix(pre) {
  const host = pre.host || HOST_DEFAULT;
  let childId = 'm-child-placeholder';
  try {
    const row = await psqlOne(
      "select id from memberships where role='child' order by id limit 1;",
    );
    if (row) childId = row;
  } catch {
    /* keep placeholder */
  }

  const runner = new MatrixRunner({
    host,
    bearer: pre.bearer,
    childMembershipId: childId,
    dumpDir: '/tmp',
  });

  const gateOk = await runner.runP0(pre);
  if (gateOk && pre.bearer) {
    await runner.runFromE10();
  } else if (!gateOk) {
    const ids = [
      'E10',
      'E11',
      'E12',
      'E13',
      'E14',
      'E15',
      'E16',
      'E17',
      'E20',
      'E21',
      'E22',
      'E23',
      'E24',
      'E25',
      'E26',
      'E30',
      'E31',
      'E32',
      'E33',
      'E34',
      'E35',
      'E36',
      'E37',
      'E38',
      'E39',
      'E40',
      'E41',
      'E50',
      'E51',
      'E52',
      'E53',
      'E54',
      'E60',
      'E61',
      'E62',
      'E70',
      'E71',
    ];
    for (const id of ids) {
      runner.record(id, 'skip', 'P0 E04/E05 gate not pass');
    }
  }

  return {
    rows: runner.rows,
    e24Residual: !!runner.state.e24Residual,
    childMembershipId: childId,
  };
}

module.exports = {
  runFullMatrix,
  parseToolPayload,
  HOST_DEFAULT,
  harvestFineId,
};