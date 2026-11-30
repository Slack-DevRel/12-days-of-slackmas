import { isCodeChannel } from '../../lib/code-channel.js';
import { respondToMessage } from '../../lib/conversation.js';
import { findSession, startSession } from '../../lib/sessions.js';

const resolveSession = async (client, message, teamId) => {
  const existing = findSession(message.channel);
  if (existing) return existing;
  if (!(await isCodeChannel(client, message.channel))) return null;
  return startSession({ channelId: message.channel, ownerId: message.user, teamId, day: 1 });
};

const sessionMessageCallback = async ({ client, message, context, logger }) => {
  if (message.subtype || message.bot_id) return;

  try {
    const teamId = message.team ?? context.teamId;
    const session = await resolveSession(client, message, teamId);
    if (!session) return;
    await respondToMessage(
      { client, session, user: message.user, teamId, text: message.text ?? '', logger },
      { botUserId: context.botUserId },
    );
  } catch (error) {
    logger.error(error);
  }
};

export { sessionMessageCallback };
