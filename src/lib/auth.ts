export const getUserId = (): string | null => {
  return localStorage.getItem('userId');
};

export const setUserId = (userId: string): void => {
  localStorage.setItem('userId', userId);
};

export const removeUserId = (): void => {
  localStorage.removeItem('userId');
};

export const getCurrentUser = () => {
  const userJson = localStorage.getItem('currentUser');
  return userJson ? JSON.parse(userJson) : null;
};

export const setCurrentUser = (user: any): void => {
  localStorage.setItem('currentUser', JSON.stringify(user));
};

export const removeCurrentUser = (): void => {
  localStorage.removeItem('currentUser');
};

