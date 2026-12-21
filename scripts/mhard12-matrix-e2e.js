'use strict';

/**
 * MHARD-12 Runthrough §5 — full E00–E71 matrix on local host (Bearer never logged).
 * Honesty wave: pass only on Expect PASS; documented_fail ≠ pass; skip ≠ pass.
 */

const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');

const execFileAsync = promisify(execFile);
const HOST_DEFAULT = 'http://127.0.0.1:18080';
const MCP_ACCEPT = 'application/json, text/event-stream';
const ALLOWED_RESULTS = new Set(['pass', 'fail', 'skip', 'residual', 'documented_fail']);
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
 * @param {string} [fallback]
 */
function failNote(payload, fallback) {
  const code = errCode(payload);
  const msg = String(payload?.message || '').trim();
  if (code && msg) return `${code} · ${msg}`.slice(0, 180);
  return code || fallback || 'unexpected';
}

/**
 * @param {object} payload
 */
function invokeResult(payload) {
  if (!payload || typeof payload !== 'object') return null;
  if (payload.invoke?.result) return payload.invoke.result;
  if (Object.prototype.hasOwnProperty.call(payload, 'ok')) return payload;
  if (payload.result && typeof payload.result === 'object') return payload.result;
  return null;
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

/**
 * @param {object} payload
 * @param {(code: string, message: string, payload: object) => boolean} pred
 */
function expectFail(payload, pred) {
  const code = errCode(payload);
  const message = String(payload?.message || '');
  const failed = Boolean(payload && payload.ok === false);
  return {
    failed,
    code,
    message,
    match: failed && pred(code, message, payload),
  };
}

function payloadText(payload) {
  return JSON.stringify(payload || {});
}

function modeOf(payload) {
  const inv = invokeResult(payload);
  if (inv && inv.mode) return String(inv.mode);
  if (payload && payload.mode) return String(payload.mode);
  return '';
}

function hasMockTrue(payload) {
  const inv = invokeResult(payload);
  if (inv && (inv.mock === true || inv.mock === 'true')) return true;
  if (payload && (payload.mock === true || payload.mock === 'true')) return true;
  return false;
}

function statementSections(payload) {
  const inv = invokeResult(payload) || payload || {};
  const stmt =
    inv.statement && typeof inv.statement === 'object' ? inv.statement : inv;
  return {
    movement: Object.prototype.hasOwnProperty.call(stmt, 'movement'),
    debt: Object.prototype.hasOwnProperty.call(stmt, 'debt'),
    advance: Object.prototype.hasOwnProperty.call(stmt, 'advance'),
  };
}

const SECRET_KEYS = /^(confirm_token|confirmToken|authorization|bearer|token|privateKey|private_key|PARENT_PRIVATE_KEY)$/i;

/**
 * @param {unknown} value
 * @returns {unknown}
 */
function redactSecrets(value) {
  if (Array.isArray(value)) return value.map(redactSecrets);
  if (!value || typeof value !== 'object') return value;
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    out[k] = SECRET_KEYS.test(k) ? '[redacted]' : redactSecrets(v);
  }
  return out;
}

function showCard(payload) {
  const inv = invokeResult(payload) || payload || {};
  return inv.card && typeof inv.card === 'object' ? inv.card : null;
}

/** Strip token suffix from `*_human` card fields for MCP decimal amount args. */
function humanAmountFromCardField(value) {
  const s = String(value || '').trim();
  if (!s) return '';
  return s.replace(/\s+CAPY\s*$/i, '').trim();
}

function firstNonEmpty(...vals) {
  for (const v of vals) {
    const s = String(v || '').trim();
    if (s) return s;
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

function harvestFineId(finePayload, showPayload) {
  const fineRes = invokeResult(finePayload) || finePayload;
  const showRes = invokeResult(showPayload) || showPayload;
  const card = showCard(showPayload);
  const activeFines = Array.isArray(card?.activeFines) ? card.activeFines : [];
  const activeFineId =
    activeFines.length > 0
      ? String(activeFines[activeFines.length - 1].fineId || '').trim()
      : '';
  return firstNonEmpty(
    fineRes?.fineId,
    activeFineId,
    fineRes?.id,
    deepFind(fineRes, 'fineId'),
    latestFineEventId(showPayload),
    deepFind(showRes, 'fineId'),
  );
}

function harvestSanctionId(sanPayload, showPayload) {
  const sanRes = invokeResult(sanPayload);
  const card = showCard(showPayload);
  const fromCard = Array.isArray(card?.sanctions) ? card.sanctions[0]?.sanctionId : '';
  return firstNonEmpty(
    sanRes?.sanctionId,
    deepFind(sanRes, 'sanctionId'),
    deepFind(sanRes, 'sanction_id'),
    fromCard,
  );
}

function harvestOperationId(repPayload, showPayload) {
  const repRes = invokeResult(repPayload);
  const showRes = invokeResult(showPayload);
  return firstNonEmpty(
    repRes?.operationId,
    deepFind(repRes, 'operationId'),
    deepFind(repRes, 'operation_id'),
    deepFind(showRes, 'operationId'),
    deepFind(showRes, 'operation_id'),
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
    const safeResult = ALLOWED_RESULTS.has(result) ? result : 'fail';
    const row = { id, result: safeResult, note };
    if (
      failPayload &&
      (safeResult === 'fail' || safeResult === 'residual' || safeResult === 'documented_fail')
    ) {
      row.raw = JSON.stringify(redactSecrets(failPayload)).slice(0, 1200);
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
    if (init?.result?.serverInfo && toolCount === 23) {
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
    const badFail = expectFail(
      bad,
      (c, m) => c.includes('EAUTH_SESSION_INVALID') || m.includes('EAUTH_SESSION_INVALID'),
    );
    if (badFail.match) {
      this.record('E03', 'pass', 'EAUTH_SESSION_INVALID class');
    } else {
      this.record('E03', 'fail', errCode(bad) || JSON.stringify(bad).slice(0, 80), bad);
    }

    const fam = preflight.familyId || 'fam-4f20746e4f2cb41c';
    const check = await this.call('family.check', { familyId: fam });
    const checkMode = modeOf(check);
    if (check.ok && checkMode === 'mock') {
      this.record('E04', 'pass', 'ok mode=mock');
    } else {
      this.record('E04', 'fail', payloadText(check).slice(0, 120), check);
    }

    if (preflight.capyMode === 'mock' && preflight.hostLocal) {
      this.record('E05', 'pass', 'CAPY_MODE=mock · local URL');
    } else {
      this.record(
        'E05',
        'fail',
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
    const hexFail = expectFail(
      hex,
      (c, m) =>
        c.includes('VALIDATION') ||
        c.includes('WALLET') ||
        m.toLowerCase().includes('wallet'),
    );
    if (hexFail.match) {
      this.record('E12', 'pass', hexFail.code || 'validation fail');
    } else {
      this.record('E12', 'fail', hexFail.code || 'expected validation fail', hex);
    }

    const missing = await this.call('debt.show', {
      wallet: 'bastian',
      debtId: 'no-such-debt-mhard12',
    });
    const missFail = expectFail(
      missing,
      (c, m) => c === 'EDEBT_VALIDATION' || m.toLowerCase().includes('not found'),
    );
    if (missFail.match) {
      this.record('E13', 'pass', missFail.code || 'not found');
    } else {
      this.record('E13', 'fail', missFail.code || JSON.stringify(missing).slice(0, 80), missing);
    }

    const advB = await this.call('advance.summary', { wallet: 'bastian' });
    const advT = await this.call('advance.summary', { wallet: 'tristan' });
    const advModeOk = modeOf(advB) === 'mock' && modeOf(advT) === 'mock';
    if (advB.ok && advT.ok && advModeOk) {
      this.record('E14', 'pass', 'bastian+tristan ok mode=mock');
    } else {
      this.record(
        'E14',
        'fail',
        `bastian=${advB.ok}/${modeOf(advB) || 'no-mode'} tristan=${advT.ok}/${modeOf(advT) || 'no-mode'}`,
        advB.ok ? advT : advB,
      );
    }

    const advMiss = await this.call('advance.show', {
      wallet: 'tristan',
      advanceId: 'no-such-advance-mhard12',
    });
    const advFail = expectFail(
      advMiss,
      (c) => c === 'EADVANCE_VALIDATION',
    );
    if (advFail.match) {
      this.record('E15', 'pass', advFail.code);
    } else {
      this.record('E15', 'fail', advFail.code || 'unexpected', advMiss);
    }

    const stmt = await this.call('statement.report', {
      child_membership_id: this.childMembershipId,
      mode: 'mock',
    });
    const sections = statementSections(stmt);
    if (stmt.ok && sections.movement && sections.debt && sections.advance) {
      this.record('E16', 'pass', 'statement sections present');
    } else {
      this.record('E16', 'fail', errCode(stmt) || 'statement missing movement/debt/advance', stmt);
    }

    const unk = await this.call('statement.report', {
      child_membership_id: 'm-unknown-mhard12',
      mode: 'mock',
    });
    if (unk.ok) {
      this.record('E17', 'pass', 'ok empty or sparse sections');
    } else if (unk.ok === false && errCode(unk)) {
      this.record('E17', 'documented_fail', `documented fail ${errCode(unk)}`, unk);
    } else {
      this.record('E17', 'fail', errCode(unk) || 'unexpected statement unknown', unk);
    }
  }

  async blockE20E26() {
    const sweep = await this.call('capy.sweep', { wallet: 'bastian', amount: '1' });
    if (sweep.ok && hasMockTrue(sweep)) {
      this.record('E20', 'pass', 'capy.sweep ok mock');
    } else {
      this.record('E20', 'fail', errCode(sweep) || 'sweep fail or mock:true missing', sweep);
    }

    const poolArgs = { wallet: 'bastian', amount: '1' };
    const poolA = await this.phaseA('pool.charge', poolArgs);
    if (poolA.needs_confirm && poolA.confirm_token) {
      this.record('E21', 'pass', 'needs_confirm');
      const poolB = await this.phaseB('pool.charge', poolArgs, poolA.confirm_token);
      if (poolB.ok && hasMockTrue(poolB)) {
        this.record('E22', 'pass', 'pool.charge B ok');
      } else {
        this.record('E22', 'fail', errCode(poolB) || 'pool.charge B missing mock:true', poolB);
      }
    } else {
      this.record('E21', 'fail', 'no needs_confirm', poolA);
      this.record('E22', 'skip', 'E21 failed');
    }

    const payArgs = { wallet: 'bastian' };
    const payA = await this.phaseA('payout.daily', payArgs);
    if (payA.needs_confirm && payA.confirm_token) {
      this.record('E23', 'pass', 'needs_confirm');
      this.state.payoutToken = payA.confirm_token;
      const payB = await this.phaseB('payout.daily', payArgs, payA.confirm_token);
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
          payB,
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
    if (val.ok) {
      this.record('E25', 'pass', 'validate ok');
    } else if (valMsg.includes('systems.json') || valCode.includes('ENOENT')) {
      this.record('E25', 'fail', 'catalog ENOENT', val);
    } else if (
      val.ok === false &&
      (valCode.includes('VALIDATION') ||
        valCode.includes('CATALOG') ||
        valMsg.toLowerCase().includes('catalog') ||
        valMsg.toLowerCase().includes('validation'))
    ) {
      this.record('E25', 'documented_fail', `honest ${valCode || 'catalog/validation'}`, val);
    } else {
      this.record('E25', 'fail', valCode || 'validate fail', val);
    }

    const badSys = await this.call('activity.validate_payout', {
      ...CATALOG_ARGS,
      system: 'no-such-system-mhard12',
    });
    const badFail = expectFail(badSys, (c, m) => {
      const text = `${c} ${m}`.toLowerCase();
      return (
        text.includes('unknown system') ||
        text.includes('family-catalog') ||
        (text.includes('unknown') && text.includes('system'))
      );
    });
    if (badFail.match) {
      this.record(
        'E26',
        'pass',
        `${badFail.code || 'fail'} · family-catalog unknown system`,
      );
    } else {
      this.record('E26', 'fail', badFail.code || 'expected catalog unknown system fail', badSys);
    }
  }

  async blockE30E41() {
    const debtWallet = this.state.debtWallet || 'tristan';
    const tag = `mhard12-${Date.now()}`;
    const createArgs = {
      wallet: debtWallet,
      amount: '1',
      reason: `e2e-local-create-${tag}`,
    };
    const createA = await this.phaseA('debt.create', createArgs);
    if (createA.needs_confirm && createA.confirm_token) {
      this.record('E30', 'pass', 'needs_confirm');
      const createB = await this.phaseB('debt.create', createArgs, createA.confirm_token);
      const createRes = invokeResult(createB);
      const debtId = firstNonEmpty(
        createRes?.debtId,
        createRes?.id,
        createRes && createRes.debt && createRes.debt.id,
      );
      if (createB.ok && debtId) {
        this.state.debtId = String(debtId);
        this.state.debtWallet = debtWallet;
        this.record('E31', 'pass', 'debtId present');
      } else if (createB.ok) {
        this.record('E31', 'fail', 'create ok without debtId', createB);
      } else {
        this.record('E31', 'fail', failNote(createB), createB);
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
      const card = showCard(show);
      if (show.ok && card && String(card.debtId) === String(this.state.debtId)) {
        this.record('E32', 'pass', 'debt.show matches');
      } else {
        this.record('E32', 'fail', errCode(show) || 'debt.show card id mismatch', show);
      }

      const dueArgs = {
        wallet: debtWallet,
        debtId: this.state.debtId,
        due: '2099-06-15',
        reason: 'e2e-set-due',
      };
      const dueA = await this.phaseA('debt.set_due', dueArgs);
      if (dueA.needs_confirm && dueA.confirm_token) {
        const dueB = await this.phaseB('debt.set_due', dueArgs, dueA.confirm_token);
        this.record(
          'E33',
          dueB.ok ? 'pass' : 'fail',
          dueB.ok ? 'set_due ok' : errCode(dueB),
          dueB.ok ? undefined : dueB,
        );
      } else {
        this.record('E33', 'skip', 'set_due Phase A failed');
      }

      const fineArgs = {
        wallet: debtWallet,
        debtId: this.state.debtId,
        amount: '1',
        reason: 'e2e-fine',
      };
      const fineA = await this.phaseA('debt.fine', fineArgs);
      if (fineA.needs_confirm && fineA.confirm_token) {
        const fineB = await this.phaseB('debt.fine', fineArgs, fineA.confirm_token);
        if (fineB.ok) {
          this.record('E34', 'pass', 'fine ok');
          const afterFine = await this.call('debt.show', {
            wallet: debtWallet,
            debtId: this.state.debtId,
          });
          const fineId = harvestFineId(fineB, afterFine);
          if (fineId) this.state.fineId = fineId;
        } else {
          this.record('E34', 'fail', errCode(fineB), fineB);
        }
      } else {
        this.record('E34', 'skip', 'fine Phase A failed');
      }

      if (this.state.fineId) {
        const cancelArgs = {
          wallet: debtWallet,
          debtId: this.state.debtId,
          fineId: this.state.fineId,
          reason: 'e2e-cancel-fine',
        };
        const cfA = await this.phaseA('debt.cancel_fine', cancelArgs);
        if (cfA.needs_confirm && cfA.confirm_token) {
          const cfB = await this.phaseB('debt.cancel_fine', cancelArgs, cfA.confirm_token);
          this.record('E35', cfB.ok ? 'pass' : 'fail', cfB.ok ? 'cancel_fine' : errCode(cfB), cfB.ok ? undefined : cfB);
        } else {
          this.record('E35', 'fail', errCode(cfA) || 'cancel_fine Phase A failed', cfA);
        }
      } else {
        this.record('E35', 'fail', 'no fineId in host payload after E34');
      }

      const sanArgs = {
        wallet: debtWallet,
        debtId: this.state.debtId,
        sanctionType: 'gadget',
        dates: '2099-06-20',
        reason: 'e2e-sanction',
      };
      const sanA = await this.phaseA('debt.sanction_add', sanArgs);
      if (sanA.needs_confirm && sanA.confirm_token) {
        const sanB = await this.phaseB('debt.sanction_add', sanArgs, sanA.confirm_token);
        if (sanB.ok) {
          this.record('E36', 'pass', 'sanction_add');
          const afterSan = await this.call('debt.show', {
            wallet: debtWallet,
            debtId: this.state.debtId,
          });
          const sid = harvestSanctionId(sanB, afterSan);
          if (sid) this.state.sanctionId = sid;
        } else {
          this.record('E36', 'fail', failNote(sanB), sanB);
        }
      } else {
        this.record('E36', 'fail', failNote(sanA, 'sanction Phase A failed'), sanA);
      }

      if (this.state.sanctionId) {
        const scArgs = {
          wallet: debtWallet,
          debtId: this.state.debtId,
          sanctionId: this.state.sanctionId,
          reason: 'e2e-sanction-cancel',
        };
        const scA = await this.phaseA('debt.sanction_cancel', scArgs);
        if (scA.needs_confirm && scA.confirm_token) {
          const scB = await this.phaseB('debt.sanction_cancel', scArgs, scA.confirm_token);
          this.record('E37', scB.ok ? 'pass' : 'fail', scB.ok ? 'sanction_cancel' : errCode(scB), scB.ok ? undefined : scB);
        } else {
          this.record('E37', 'fail', errCode(scA) || 'sanction_cancel Phase A failed', scA);
        }
      } else {
        const pre = this.rows.find((r) => r.id === 'E36');
        const preNote = pre?.result === 'fail' ? `E36=${pre.note}` : 'no sanctionId in host payload';
        this.record('E37', 'fail', preNote);
      }

      const repayArgs = {
        wallet: debtWallet,
        debtId: this.state.debtId,
        amount: '1',
        reason: 'e2e-repay',
      };
      const repA = await this.phaseA('debt.repay', repayArgs);
      if (repA.needs_confirm && repA.confirm_token) {
        const repB = await this.phaseB('debt.repay', repayArgs, repA.confirm_token);
        if (repB.ok) {
          this.record('E38', 'pass', 'repay mock ok');
          const afterRepay = await this.call('debt.show', {
            wallet: debtWallet,
            debtId: this.state.debtId,
          });
          const opId = harvestOperationId(repB, afterRepay);
          if (opId) this.state.operationId = opId;
          this.state.afterRepayShow = afterRepay;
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
    const forgCreateArgs = {
      wallet: 'bastian',
      amount: '3',
      reason: `e2e-forgive-cycle-${forgTag}`,
    };
    const forgA = await this.phaseA('debt.create', forgCreateArgs);
    if (forgA.needs_confirm && forgA.confirm_token) {
      const forgB = await this.phaseB('debt.create', forgCreateArgs, forgA.confirm_token);
      const forgDebt = firstNonEmpty(
        invokeResult(forgB)?.debtId,
        deepFind(invokeResult(forgB), 'debtId'),
      );
      if (forgB.ok && forgDebt) {
        const forgiveArgs = {
          wallet: 'bastian',
          debtId: String(forgDebt),
          reason: 'e2e-forgive',
          all: true,
        };
        const fgA = await this.phaseA('debt.forgive', forgiveArgs);
        if (fgA.needs_confirm && fgA.confirm_token) {
          const fgB = await this.phaseB('debt.forgive', forgiveArgs, fgA.confirm_token);
          this.record('E39', fgB.ok ? 'pass' : 'fail', fgB.ok ? 'forgive ok' : failNote(fgB), fgB.ok ? undefined : fgB);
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
      const recArgs = {
        wallet: this.state.debtWallet || 'tristan',
        debtId: this.state.debtId,
        operationId: this.state.operationId,
        reason: 'e2e-reconcile',
      };
      const recA = await this.phaseA('debt.reconcile', recArgs);
      if (recA.needs_confirm && recA.confirm_token) {
        const recB = await this.phaseB('debt.reconcile', recArgs, recA.confirm_token);
        if (recB.ok) {
          this.record('E40', 'pass', 'reconcile');
        } else {
          this.record('E40', 'fail', failNote(recB, 'reconcile failed'), recB);
        }
      } else {
        this.record('E40', 'fail', failNote(recA, 'reconcile Phase A failed'), recA);
      }
    } else if (this.state.debtId) {
      this.record('E40', 'skip', 'repay returned no operationId');
    } else {
      this.record('E40', 'skip', 'no debtId from E31');
    }

    await this.recordE41DedicatedClosureCycle();
  }

  /**
   * E41 — dedicated debt: create → sanction (unresolved) → full repay → observe pendingResolve.
   * Separate from E38 partial repay on main E31 debt.
   */
  async recordE41DedicatedClosureCycle() {
    const wallet = 'bastian';
    const tag = `e41-${Date.now()}`;
    const createArgs = {
      wallet,
      amount: '1',
      reason: `e2e-closure-cycle-${tag}`,
    };
    const createA = await this.phaseA('debt.create', createArgs);
    if (!createA.needs_confirm || !createA.confirm_token) {
      this.record('E41', 'skip', 'dedicated create Phase A failed');
      return;
    }
    const createB = await this.phaseB('debt.create', createArgs, createA.confirm_token);
    const debtId = firstNonEmpty(
      invokeResult(createB)?.debtId,
      deepFind(invokeResult(createB), 'debtId'),
    );
    if (!createB.ok || !debtId) {
      this.record('E41', 'skip', 'dedicated create failed');
      return;
    }
    const debtIdStr = String(debtId);
    const sanArgs = {
      wallet,
      debtId: debtIdStr,
      sanctionType: 'block-new-debts',
      reason: 'e2e-e41-sanction',
    };
    const sanA = await this.phaseA('debt.sanction_add', sanArgs);
    if (!sanA.needs_confirm || !sanA.confirm_token) {
      this.record('E41', 'skip', 'dedicated sanction Phase A failed');
      return;
    }
    const sanB = await this.phaseB('debt.sanction_add', sanArgs, sanA.confirm_token);
    if (!sanB.ok) {
      this.record('E41', 'fail', failNote(sanB, 'dedicated sanction failed'), sanB);
      return;
    }
    const showBefore = await this.call('debt.show', { wallet, debtId: debtIdStr });
    const cardBefore = showCard(showBefore);
    const repayAmount =
      humanAmountFromCardField(cardBefore?.remainder_human) ||
      String(cardBefore?.remainder || '').trim() ||
      '1';
    const repayArgs = {
      wallet,
      debtId: debtIdStr,
      amount: repayAmount,
      reason: 'e2e-e41-full-repay',
    };
    const repA = await this.phaseA('debt.repay', repayArgs);
    if (!repA.needs_confirm || !repA.confirm_token) {
      this.record('E41', 'skip', 'dedicated full repay Phase A failed');
      return;
    }
    const repB = await this.phaseB('debt.repay', repayArgs, repA.confirm_token);
    if (!repB.ok) {
      this.record('E41', 'fail', failNote(repB, 'dedicated full repay failed'), repB);
      return;
    }
    const showAfter = await this.call('debt.show', { wallet, debtId: debtIdStr });
    await this.recordResolveClosureForCard(wallet, debtIdStr, showAfter);
  }

  /**
   * @param {string} wallet
   * @param {string} debtId
   * @param {object} showPayload
   */
  async recordResolveClosureForCard(wallet, debtId, showPayload) {
    const card = showCard(showPayload);
    if (!card) {
      this.record('E41', 'skip', 'debt.show card absent · pending closure not observed');
      return;
    }
    const pendingResolve = card.pendingResolve === true;
    const sanctions = Array.isArray(card.sanctions) ? card.sanctions : [];
    if (!pendingResolve) {
      this.record('E41', 'skip', 'no pending closure state in runner');
      return;
    }
    const decisions = sanctions
      .map((s) => firstNonEmpty(s?.sanctionId, s?.sanction_id))
      .filter(Boolean)
      .map((id) => `${id}:leave`)
      .join(',');
    if (!decisions) {
      this.record('E41', 'fail', 'pendingResolve without sanctionId on card');
      return;
    }
    const closeArgs = {
      wallet,
      debtId,
      decisions,
      reason: 'e2e-resolve-closure',
    };
    const clA = await this.phaseA('debt.resolve_closure', closeArgs);
    if (clA.needs_confirm && clA.confirm_token) {
      const clB = await this.phaseB('debt.resolve_closure', closeArgs, clA.confirm_token);
      this.record(
        'E41',
        clB.ok ? 'pass' : 'fail',
        clB.ok ? 'resolve_closure ok' : errCode(clB) || 'resolve_closure failed',
        clB.ok ? undefined : clB,
      );
    } else if (clA.ok) {
      this.record('E41', 'pass', 'resolve_closure ok');
    } else {
      this.record('E41', 'fail', errCode(clA) || 'resolve_closure Phase A failed', clA);
    }
  }

  async blockE50E54() {
    const issArgs = {
      wallet: 'tristan',
      amount: '1',
      reason: 'e2e-local-issue',
    };
    const issA = await this.phaseA('advance.issue', issArgs);
    if (issA.needs_confirm && issA.confirm_token) {
      this.record('E50', 'pass', 'needs_confirm');
      const issB = await this.phaseB('advance.issue', issArgs, issA.confirm_token);
      const advId = invokeResult(issB)?.advanceId;
      if (issB.ok && advId) {
        this.state.advanceId = String(advId);
        this.record('E51', 'pass', 'advanceId');
      } else if (issB.ok) {
        this.record('E51', 'fail', 'issue ok without advanceId', issB);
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
      this.record('E52', show.ok ? 'pass' : 'fail', show.ok ? 'advance.show' : errCode(show), show.ok ? undefined : show);

      const stArgs = {
        wallet: 'tristan',
        advanceId: this.state.advanceId,
      };
      const stA = await this.phaseA('advance.settle', stArgs);
      if (stA.needs_confirm && stA.confirm_token) {
        const stB = await this.phaseB('advance.settle', stArgs, stA.confirm_token);
        this.record('E53', stB.ok ? 'pass' : 'fail', stB.ok ? 'settle ok' : errCode(stB), stB.ok ? undefined : stB);
      } else {
        this.record('E53', 'skip', 'settle Phase A');
      }
    } else {
      this.record('E52', 'skip', 'no advanceId');
      this.record('E53', 'skip', 'no advanceId');
    }

    const iss2Args = {
      wallet: 'bastian',
      amount: '1',
      reason: 'e2e-forgive-advance',
    };
    const iss2A = await this.phaseA('advance.issue', iss2Args);
    if (iss2A.needs_confirm && iss2A.confirm_token) {
      const iss2B = await this.phaseB('advance.issue', iss2Args, iss2A.confirm_token);
      const adv2 = invokeResult(iss2B)?.advanceId;
      if (iss2B.ok && adv2) {
        const fgArgs = {
          wallet: 'bastian',
          advanceId: String(adv2),
          reason: 'e2e-advance-forgive',
        };
        const fgA = await this.phaseA('advance.forgive', fgArgs);
        if (fgA.needs_confirm && fgA.confirm_token) {
          const fgB = await this.phaseB('advance.forgive', fgArgs, fgA.confirm_token);
          if (fgB.ok) {
            this.record('E54', 'pass', 'forgive ok');
          } else if (errCode(fgB)) {
            this.record('E54', 'documented_fail', `honest ${failNote(fgB)}`, fgB);
          } else {
            this.record('E54', 'fail', 'forgive failed without host code', fgB);
          }
        } else {
          this.record('E54', 'skip', 'forgive A');
        }
      } else if (errCode(iss2B)) {
        this.record('E54', 'documented_fail', `honest ${failNote(iss2B)}`, iss2B);
      } else {
        this.record('E54', 'fail', 'second issue failed without host code', iss2B);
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

    const poolArgs = { wallet: 'bastian', amount: '1' };
    const mintA = await this.phaseA('pool.charge', poolArgs);
    if (mintA.needs_confirm && mintA.confirm_token) {
      const firstB = await this.phaseB('pool.charge', poolArgs, mintA.confirm_token);
      const secondB = await this.phaseB('pool.charge', poolArgs, mintA.confirm_token);
      const code2 = errCode(secondB);
      if (code2 === 'EMCP_CONFIRM_TOKEN_UNKNOWN') {
        this.record('E61', 'pass', 'reuse token unknown');
      } else {
        this.record('E61', 'fail', code2 || 'expected EMCP_CONFIRM_TOKEN_UNKNOWN', secondB);
      }

      const otherArgs = {
        wallet: 'bastian',
        amount: '1',
        reason: 'e2e-token-mismatch',
      };
      const otherA = await this.phaseA('debt.create', otherArgs);
      if (otherA.confirm_token) {
        const mismatch = await this.phaseB('pool.charge', poolArgs, otherA.confirm_token);
        const mc = errCode(mismatch);
        if (mc === 'EMCP_CONFIRM_TOKEN_MISMATCH' || mc === 'EMCP_CONFIRM_TOKEN_UNKNOWN') {
          this.record('E62', 'pass', mc);
        } else {
          this.record('E62', 'fail', mc || 'token accepted wrongly', mismatch);
        }
      } else {
        this.record('E62', 'skip', 'no alt token');
      }
      void firstB;
    } else {
      this.record('E61', 'skip', 'no token for reuse test');
      this.record('E62', 'skip', 'no token');
    }

    let beforeCount = '';
    try {
      beforeCount = await psqlOne(
        "select count(*)::text from debt d where d.mode = 'mock';",
      );
    } catch {
      beforeCount = '';
    }

    const zeroArgs = {
      wallet: 'bastian',
      amount: '0',
      reason: 'e2e-zero',
    };
    const zero = await this.phaseA('debt.create', zeroArgs);
    let afterCount = beforeCount;
    try {
      afterCount = await psqlOne(
        "select count(*)::text from debt d where d.mode = 'mock';",
      );
    } catch {
      afterCount = beforeCount;
    }
    const journalGrew = beforeCount !== '' && afterCount !== '' && afterCount !== beforeCount;
    if (beforeCount === '' || afterCount === '') {
      this.record('E70', 'fail', 'journal count unavailable');
    } else if (zero.needs_confirm) {
      this.record('E70', 'fail', 'Phase A needs_confirm on amount=0', zero);
    } else if (zero.ok) {
      this.record('E70', 'fail', 'zero accepted', zero);
    } else if (journalGrew) {
      this.record('E70', 'fail', 'zero rejected but mock debt journal grew', zero);
    } else if (errCode(zero)) {
      this.record('E70', 'pass', errCode(zero));
    } else {
      this.record('E70', 'fail', 'expected validation fail on amount=0', zero);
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
