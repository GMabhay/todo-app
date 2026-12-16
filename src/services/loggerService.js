import { env } from '@/config/env';

export const loggerService = {
  info(message, context) {
    if (env.isDev) {
      console.info(`[INFO] ${message}`, context ?? '');
    }
  },

  error(message, error) {
    if (env.isDev) {
      console.error(`[ERROR] ${message}`, error);
    }
  },
};