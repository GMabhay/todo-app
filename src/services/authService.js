import { storageService } from './storageService';
import { loggerService } from './loggerService';

const TOKEN_KEY = 'access_token';
const USER_KEY = 'current_user';

export const authService = {
  async login(email) {
    const mockUser = { id: 1, name: 'Demo User', email };
    const mockToken = `mock-jwt-${Date.now()}`;

    storageService.set(TOKEN_KEY, mockToken);
    storageService.set(USER_KEY, mockUser);
    loggerService.info('User logged in', mockUser);

    return mockUser;
  },

  logout() {
    storageService.remove(TOKEN_KEY);
    storageService.remove(USER_KEY);
    loggerService.info('User logged out');
  },

  getCurrentUser() {
    return storageService.get(USER_KEY, null);
  },
};