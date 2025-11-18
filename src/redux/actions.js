export const setState = (payload) => ({
  type: 'SET',
  payload,
});

export const logout = () => ({
  type: 'LOGOUT',
});
