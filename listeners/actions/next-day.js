import { pickedDayBlocks } from '../../lib/content.js';
import { runDay } from '../../lib/days.js';
import { findSession } from '../../lib/sessions.js';

const nextDayCallback = async ({ ack, action, body, client, context, respond, logger }) => {
  try {
    await ack();
    const { channelId, day } = JSON.parse(action.value);
    const session = findSession(channelId);
    if (!session) return;
    if (session.busy) {
      await respond({
        response_type: 'ephemeral',
        replace_original: false,
        text: "I'm still working. Try again in a moment.",
      });
      return;
    }

    const user = body.user.id;
    await client.chat.update({
      channel: channelId,
      ts: body.message.ts,
      text: `<@${user}> picked day ${day}`,
      blocks: pickedDayBlocks({ user, day }),
    });
    await runDay({ client, session, user, teamId: body.user.team_id ?? context.teamId, logger }, day);
  } catch (error) {
    logger.error(error);
  }
};

export { nextDayCallback };
