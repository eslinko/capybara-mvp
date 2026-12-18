'use strict';

/** SOA-21 (H5) — debt orchestrator shared constants/errors (U-mod internal). */

const LEDGER_OPS = Object.freeze([
  'create',
  'forgive',
  'set-due',
  'fine',
  'cancel-fine',
  'summary',
  'show',
  'repay',
  'reconcile',
  'sanction-add',
  'sanction-cancel',
  'resolve-closure',
]);

const EXIT_SUCCESS = 0;
const EXIT_VALIDATION = 1;
const EXIT_CANCEL = 2;
const EXIT_PENDING = 3;
const DUE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * @param {string} message
 * @returns {Error}
 */
function validationError(message) {
  const error = new Error(message);
  error.code = 'EDEBT_VALIDATION';
  return error;
}

/**
 * @returns {Error}
 */
function cancelError() {
  const error = new Error('debt operation cancelled');
  error.code = 'ECANCEL';
  return error;
}

/**
 * @param {string} message
 * @returns {Error}
 */
function pendingError(message) {
  const error = new Error(message);
  error.code = 'EDEBT_PENDING';
  return error;
}

/**
 * Success is 0. Confirmed failure is 1. Cancel is 2. Pending reconcile is 3.
 * @param {unknown} error
 * @returns {number}
 */
function exitCodeForDebtError(error) {
  if (error?.code === 'ECANCEL') {
    return EXIT_CANCEL;
  }
  if (error?.code === 'EDEBT_PENDING') {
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

module.exports = {
  LEDGER_OPS,
  EXIT_SUCCESS,
  EXIT_VALIDATION,
  EXIT_CANCEL,
  EXIT_PENDING,
  DUE_PATTERN,
  validationError,
  cancelError,
  pendingError,
  exitCodeForDebtError,
  hasText,
};