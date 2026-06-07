import Cookies from 'js-cookie';

export const setAuth = (token, user) => {
  Cookies.set('token', token, { expires: 7 });
  Cookies.set('user', JSON.stringify(user), { expires: 7 });
};

export const getUser = () => {
  try {
    const u = Cookies.get('user');
    return u ? JSON.parse(u) : null;
  } catch { return null; }
};

export const getToken = () => Cookies.get('token') || null;

export const logout = () => {
  Cookies.remove('token');
  Cookies.remove('user');
  window.location.href = '/';
};

export const isAuthenticated = () => !!Cookies.get('token');

export const isAdmin = (user) => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'super_admin';
};

export const getPostLoginPath = (user) => {
  if (isAdmin(user)) return '/dashboard';
  return '/home';
};
