import { isCodeChannel } from '../../lib/code-channel.js';
import { runDay } from '../../lib/days.js';
import { findSession, startSession } from '../../lib/sessions.js';

const channelName = 'Twelve days of Christmas';

const appMentionCallback = async ({ client, event, context, logger }) => {
  try {
    if (await isCodeChannel(client, event.channel)) return;

    const { channel_id: channelId } = await client.agents.conversations.create({
      name: channelName,
      session_id: `advent-${event.channel}-${event.ts}`,
      origin_channel_id: event.channel,
      origin_message_ts: event.ts,
    });
    if (findSession(channelId)) return;

    const session = startSession({
      channelId,
      originChannelId: event.channel,
      ownerId: event.user,
      teamId: event.team ?? context.teamId,
    });
    await client.chat.postMessage({
      channel: event.channel,
      thread_ts: event.thread_ts ?? event.ts,
      text: `I started <#${channelId}> for the twelve days. Join me there!`,
    });
    await runDay({ client, session, user: event.user, teamId: session.teamId, logger }, 1);
  } catch (error) {
    logger.error(error);
  }
};

export { appMentionCallback };
