/**
 * The account that owns the database can skip row-level security, so the product never
 * works as that account. Migration 0003 makes two roles without that power:
 * expiry_app reads and writes company records and cannot see any sign-in table;
 * expiry_auth is Better Auth's and cannot see any company record.
 */
export const AS_LEDGER = "set local role expiry_app";
export const AS_SIGN_IN = "set role expiry_auth";
