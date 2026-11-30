import { sessionMessageCallback } from './session-message.js';

export const register = (app) => {
  app.message(sessionMessageCallback);
};
