import { findSession } from '../../lib/sessions.js';

const agentSessionStoppedCallback = async ({ client, event, logger }) => {
  const session = findSession(event.channel);
  if (!session) return;

  try {
    session.controller?.abort(new Error('Stopped by the user'));
    session.awaiting = null;
    await client.chat.postMessage({
      channel: session.channelId,
      text: `Stopped 🛑 I didn't push anything more for day ${session.day}. Say *next* or *day ${session.day}* when you're ready.`,
    });
    await client.agents.sessions.setStatus({ channel_id: session.channelId, status: 'active' });
  } catch (error) {
    logger.error(error);
  }
};

export { agentSessionStoppedCallback };
