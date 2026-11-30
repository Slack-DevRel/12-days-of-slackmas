import { eggBlocks } from '../../lib/content.js';
import { findSession } from '../../lib/sessions.js';
import { setView } from '../../lib/turn.js';

const layEggCallback = async ({ ack, action, client, logger }) => {
  try {
    await ack();
    const { channelId, index } = JSON.parse(action.value);
    const session = findSession(channelId);
    if (!session || session.eggs[index]) return;

    session.eggs[index] = true;
    await setView(client, {
      channel_id: channelId,
      type: 'block_kit',
      view_key: 'egg-checklist',
      name: 'Eggs',
      blocks: eggBlocks(session),
    });
    if (session.eggs.every(Boolean)) {
      await client.chat.postMessage({
        channel: channelId,
        text: '🥚 All six eggs are laid! Say *next* for day seven.',
      });
    }
  } catch (error) {
    logger.error(error);
  }
};

export { layEggCallback };
