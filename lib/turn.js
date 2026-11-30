import { contextBarItems, diffThrough, nextDayBlocks, tabLinkBlocks } from './content.js';
import { sleep } from './timing.js';

const viewCreationRetryMs = 2000;

const setView = async (client, args, signal) => {
  try {
    return await client.agents.conversations.setView(args);
  } catch (error) {
    if (error?.data?.error !== 'view_creation_failed') throw error;
    await sleep(viewCreationRetryMs, signal);
    return client.agents.conversations.setView(args);
  }
};

const createTurn = ({ client, session, user, teamId, text = '', logger }, signal) => {
  const channel = session.channelId;
  const guard = () => signal.throwIfAborted();
  return {
    client,
    session,
    user,
    teamId: teamId ?? session.teamId,
    text,
    logger,
    signal,
    wait: (ms) => sleep(ms, signal),
    status: (status) => {
      guard();
      return client.agents.sessions.setStatus({ channel_id: channel, status });
    },
    say: (message) => {
      guard();
      return client.chat.postMessage({ channel, text: message });
    },
    sayWithTabLink: ({ fallback, before, tabId, after }) => {
      guard();
      return client.chat.postMessage({
        channel,
        text: fallback,
        blocks: tabLinkBlocks({ channelId: channel, tabId, before, after }),
      });
    },
    offerNextDay: (day) => {
      guard();
      return client.chat.postMessage({
        channel,
        text: `Say next for day ${day}.`,
        blocks: nextDayBlocks({ channelId: channel, day }),
      });
    },
    setView: (args) => {
      guard();
      return setView(client, { channel_id: channel, ...args }, signal);
    },
    updateDiff: (day) => {
      guard();
      return setView(
        client,
        {
          channel_id: channel,
          type: 'diff',
          content: diffThrough(day),
          base_branch: 'main',
          head_branch: 'agent/twelve-days',
        },
        signal,
      );
    },
    updateContextBar: () => {
      guard();
      return client.agents.conversations.setProperties({
        channel_id: channel,
        code_channel: { context_bar_items: contextBarItems(session.contextBar) },
      });
    },
  };
};

const runTurn = async (context, work) => {
  const { client, session, logger } = context;
  if (session.busy) return false;
  session.busy = true;
  const controller = new AbortController();
  session.controller = controller;
  try {
    await work(createTurn(context, controller.signal));
  } catch (error) {
    if (!controller.signal.aborted) {
      logger.error(error);
      await client.agents.sessions.setStatus({ channel_id: session.channelId, status: 'active' }).catch(() => {});
    }
  } finally {
    session.busy = false;
    session.controller = null;
  }
  return true;
};

export { runTurn, setView };
