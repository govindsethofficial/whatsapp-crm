/* eslint-disable no-console */
export const logInfo = (message, meta = {}) => {
  console.log(`[INFO] ${message}`, Object.keys(meta).length ? meta : '');
};

export const logError = (message, meta = {}) => {
  console.error(`[ERROR] ${message}`, Object.keys(meta).length ? meta : '');
};

export const logWarn = (message, meta = {}) => {
  console.warn(`[WARN] ${message}`, Object.keys(meta).length ? meta : '');
};

