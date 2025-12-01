const AUTH_KEY = 'crm_auth';

export const getStoredAuth = () => {
  try {
    const payload = localStorage.getItem(AUTH_KEY);
    return payload ? JSON.parse(payload) : null;
  } catch {
    return null;
  }
};

export const persistAuth = (value) => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(value));
};

export const clearStoredAuth = () => {
  localStorage.removeItem(AUTH_KEY);
};

