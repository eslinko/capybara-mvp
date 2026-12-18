'use strict';

/** SOA-21 (H5) — advance orchestrator shared constants/errors (U-mod internal). */

const LEDGER_OPS = Object.freeze(['issue', 'forgive', 'settle', 'summary', 'show']);

const EXIT_VALIDATION = 1;
const EXIT_CANCEL = 2;
const EXIT_PENDING = 3;

/**
 * @param {string} message
 * @returns {Error}
 */
function validationError(message) {
  const error = new Error(message);
  error.code = 'EADVANCE_VALIDATION';
  return error;
}

/**
 * @param {string} [message]
 * @returns {Error}
 */
function cancelError(message) {
  const error = new Error(message || 'advance operation cancelled');
  error.code = 'ECANCEL';
  return error;
}

/**
 * @param {string} message
 * @returns {Error}
 */
function pendingError(message) {
  const error = new Error(message);
  error.code = 'EADVANCE_PENDING';
  return error;
}

/**
 * @param {unknown} error
 * @returns {number}
 */
function exitCodeForAdvanceError(error) {
  if (error?.code === 'ECANCEL' || error?.code === 'TTY_REQUIRED') {
    return EXIT_CANCEL;
  }
  if (error?.code === 'EADVANCE_PENDING') {
    return EXIT_PENDING;
  }
  return EXIT_VALIDATION;
}

/**
 * @param {unknown} raw
 * @returns {boolean}
 */
function hasText(raw) {
  return raw !== undefined && raw !== null && String(raw).trim() !== '';
}

/**
 * A mined receipt is successful only when its status is 1.
 * @param {unknown} receipt
 * @returns {boolean}
 */
function receiptSucceeded(receipt) {
  const status = receipt && typeof receipt === 'object' ? receipt.status : undefined;
  return status === 1 || status === 1n;
}

module.exports = {
  LEDGER_OPS,
  EXIT_VALIDATION,
  EXIT_CANCEL,
  EXIT_PENDING,
  validationError,
  cancelError,
  pendingError,
  exitCodeForAdvanceError,
  hasText,
  receiptSucceeded,
};