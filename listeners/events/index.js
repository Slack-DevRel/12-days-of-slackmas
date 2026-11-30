import { agentSessionStoppedCallback } from './agent-session-stopped.js';
import { appHomeOpenedCallback } from './app-home-opened.js';
import { appMentionCallback } from './app-mention.js';

export const register = (app) => {
  app.event('agent_session_stopped', agentSessionStoppedCallback);
  app.event('app_home_opened', appHomeOpenedCallback);
  app.event('app_mention', appMentionCallback);
};
