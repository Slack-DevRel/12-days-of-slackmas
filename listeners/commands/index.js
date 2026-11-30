import { contextBarActions } from '../../lib/content.js';
import { runTestsCallback, summarizeCallback } from './context-bar-actions.js';

export const register = (app) => {
  app.command(`/${contextBarActions.runTests}`, runTestsCallback);
  app.command(`/${contextBarActions.summarize}`, summarizeCallback);
};
