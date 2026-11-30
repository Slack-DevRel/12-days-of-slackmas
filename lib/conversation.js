import { answerPipers, lastDay, renameSession, reviewCanvas, runDay } from './days.js';
import { isDay } from './gifts.js';

const helpText =
  'Click *Next* or say *next* for the next day, or *day 1* to *day 12* to jump to one. Ask me to *rename* the channel once it covers all twelve days. In this channel you never need to @-mention me.';

const doneText = `All ${lastDay} days are done 🎄 Say *day 1* to *day 12* to replay one.`;

const mentionsSomeoneElse = (text, botUserId) =>
  [...text.matchAll(/<@([UW][A-Z0-9]+)>/g)].some(([, userId]) => userId !== botUserId);

const asksForRename = (text) => /\brename\b/i.test(text);

const requestedDay = (text) => {
  const match = text.match(/\bday\s+(\d{1,2})\b/i);
  return match ? Number(match[1]) : null;
};

const respondToMessage = async (context, { botUserId } = {}) => {
  const { client, session, text } = context;
  if (session.busy || mentionsSomeoneElse(text, botUserId)) return;
  if (/^\s*help\b/i.test(text)) {
    await client.chat.postMessage({ channel: session.channelId, text: helpText });
    return;
  }
  const jump = requestedDay(text);
  if (jump === null && asksForRename(text)) {
    await renameSession(context);
    return;
  }
  if (jump === null && session.awaiting === 'pipers') {
    await answerPipers(context);
    return;
  }
  if (jump === null && session.awaiting === 'canvas-review') {
    await reviewCanvas(context);
    return;
  }
  const day = jump ?? session.day + 1;
  if (!isDay(day)) {
    await client.chat.postMessage({ channel: session.channelId, text: doneText });
    return;
  }
  await runDay(context, day);
};

export { asksForRename, mentionsSomeoneElse, requestedDay, respondToMessage };
