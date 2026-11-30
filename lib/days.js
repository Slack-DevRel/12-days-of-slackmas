import { eggBlocks, ringsPage, swanMarkdown } from './content.js';
import { giftFor, lastDay } from './gifts.js';
import { runTurn } from './turn.js';

const sessionTitle = 'Advent page - twelve gifts';
const eggView = { type: 'block_kit', view_key: 'egg-checklist', name: 'Eggs' };
const previewView = { type: 'html', view_key: 'reports/advent-preview.html', name: 'Preview' };
const swanView = { type: 'canvas', view_key: 'swan-notes', name: 'Swan notes', access_level: 'comment' };

const originLink = ({ originChannelId }) => (originChannelId ? `<#${originChannelId}>` : 'the original channel');

const partridge = async ({ session, say }) => {
  await say(
    `On the first day of Christmas: a partridge in a pear tree 🐦🍐 I'll work here and keep ${originLink(session)} posted.\nClick *Next* or say *next* for each new day, or say *day 5* to jump ahead.`,
  );
};

const doves = async ({ session, say, wait }) => {
  await wait(1500);
  await say('🕊️🕊️ Two turtle doves are on the page.');
  session.awaiting = 'rename';
};

const hens = async ({ session, say, wait, updateContextBar }) => {
  session.contextBar.pr = false;
  await updateContextBar();
  await say('🐔🐔🐔 Three French hens for the context bar: the repo, the branch, and soon a pull request.');
  await wait(2500);
  await say('Days one to three are done, so I opened a pull request 🎁');
  session.contextBar.pr = true;
  await updateContextBar();
};

const callingBirds = async ({ updateDiff, sayWithTabLink }) => {
  await updateDiff(4);
  await sayWithTabLink({
    fallback: 'Four calling birds are in the Code tab.',
    before: '🐦🐦🐦🐦 Four calling birds are in the ',
    tabId: 'code',
    after: ' tab.',
  });
};

const goldenRings = async ({ say, setView, sayWithTabLink, updateDiff, wait }) => {
  const { view_id: viewId } = await setView({ ...previewView, content: ringsPage(0) });
  await sayWithTabLink({
    fallback: 'Watch the rings fill in on the Preview tab.',
    before: '💍 Watch the rings fill in on the ',
    tabId: viewId,
    after: ' tab.',
  });
  for (let rings = 1; rings <= 5; rings += 1) {
    await wait(2500);
    await setView({ ...previewView, content: ringsPage(rings) });
  }
  await updateDiff(5);
  await say('Five golden rings 💍 The preview updated in place five times.');
};

const geese = async ({ session, setView, sayWithTabLink, updateDiff }) => {
  session.eggs = Array(6).fill(false);
  const { view_id: viewId } = await setView({ ...eggView, blocks: eggBlocks(session) });
  await updateDiff(6);
  await sayWithTabLink({
    fallback: 'Six geese a-laying. Mark each egg as it lands on the Eggs tab.',
    before: '🪿 Six geese a-laying. Mark each egg as it lands on the ',
    tabId: viewId,
    after: ' tab.',
  });
};

const swans = async ({ client, session, setView, sayWithTabLink, updateDiff }) => {
  const { canvas_id: canvasId } = await client.canvases.create({
    title: 'Seven swans a-swimming',
    document_content: { type: 'markdown', markdown: swanMarkdown() },
  });
  session.canvasId = canvasId;
  const { view_id: viewId } = await setView({ ...swanView, canvas_id: canvasId });
  await updateDiff(7);
  await sayWithTabLink({
    fallback:
      "I wrote up the seven swans in the Swan notes canvas. Comment on any line, then say next and I'll revise it.",
    before: '🦢 I wrote up the seven swans in ',
    tabId: viewId,
    after: ". Comment on any line, then say *next* and I'll revise it.",
  });
  session.awaiting = 'canvas-review';
};

const maids = async ({ user, say, updateDiff }) => {
  await updateDiff(8);
  await say(`Done, <@${user}>! Eight maids a-milking are on day eight 🥛 The Code tab has the new diff.`);
};

const ladies = async ({ session, say, updateDiff, updateContextBar }) => {
  await updateDiff(9);
  session.contextBar.pr = true;
  session.contextBar.actions = true;
  await updateContextBar();
  await say(
    '💃 Nine ladies dancing are on the page. I added *Run tests* and *Summarize* buttons to the context bar at the top of this channel.',
  );
};

const lords = async ({ client, session, say, updateDiff, wait }) => {
  await say(
    "🦵 On it. Animating all ten lords, then I'll rerun the layout tests. Press stop next to *Working…* if you change your mind.",
  );
  const progress = await say('Lord 0 of 10 leaping…');
  for (let lord = 1; lord <= 10; lord += 1) {
    await wait(2000);
    await client.chat.update({ channel: session.channelId, ts: progress.ts, text: `Lord ${lord} of 10 leaping…` });
  }
  await updateDiff(10);
  await say('All ten lords are leaping 🦵 Day ten is in the Code tab.');
};

const pipers = async ({ session, say, wait }) => {
  await wait(1500);
  await say('Quick question before I add sound: should the pipers play *bagpipes* or *tin whistles*?');
  session.awaiting = 'pipers';
  return 'suspended';
};

const drummerTasks = [
  { id: 'drummers', title: 'Add twelve drummers' },
  { id: 'tests', title: 'Run the layout tests' },
  { id: 'pr', title: 'Update PR #12' },
];

const drummers = async ({ client, session, user, teamId, updateDiff, wait, signal }) => {
  const channel = session.channelId;
  const stream = await client.chat.startStream({
    channel,
    recipient_user_id: user,
    recipient_team_id: teamId,
    task_display_mode: 'plan',
    chunks: [
      { type: 'plan_update', title: 'Finishing the twelve days' },
      ...drummerTasks.map((task, index) => ({
        type: 'task_update',
        ...task,
        status: index === 0 ? 'in_progress' : 'pending',
      })),
    ],
  });
  for (const [index, task] of drummerTasks.entries()) {
    await wait(1500);
    if (task.id === 'drummers') await updateDiff(12);
    const next = drummerTasks[index + 1];
    signal.throwIfAborted();
    await client.chat.appendStream({
      channel,
      ts: stream.ts,
      chunks: [
        { type: 'task_update', ...task, status: 'complete' },
        ...(next ? [{ type: 'task_update', ...next, status: 'in_progress' }] : []),
      ],
    });
  }
  signal.throwIfAborted();
  await client.chat.appendStream({
    channel,
    ts: stream.ts,
    chunks: [{ type: 'markdown_text', text: 'All twelve days are on the page 🥁 PR #12 is ready for review.' }],
  });
  await client.chat.stopStream({ channel, ts: stream.ts });
  return 'stream';
};

const days = [partridge, doves, hens, callingBirds, goldenRings, geese, swans, maids, ladies, lords, pipers, drummers];

const offersNextDay = (session, outcome) => outcome === undefined && session.awaiting === null && session.day < lastDay;

const finish = async (turn, outcome) => {
  if (outcome === 'stream') return;
  if (offersNextDay(turn.session, outcome)) await turn.offerNextDay(turn.session.day + 1);
  await turn.status(outcome ?? 'active');
};

const runDay = (context, day) =>
  runTurn(context, async (turn) => {
    turn.session.day = day;
    turn.session.awaiting = null;
    await turn.status('processing');
    await finish(turn, await days[day - 1](turn));
  });

const reviewCanvas = (context) =>
  runTurn(context, async (turn) => {
    const { client, session, say } = turn;
    session.awaiting = null;
    await turn.status('processing');
    const { comments = [] } = await client.agents.conversations.getCanvas({
      channel: session.channelId,
      canvas_id: session.canvasId,
    });
    const open = comments.filter((comment) => !comment.is_resolved);
    if (open.length === 0) {
      await say('No comments on the canvas yet, so I left it as it is. Say *next* for day eight.');
    } else {
      await client.agents.conversations.setCanvasContent({
        channel: session.channelId,
        canvas_id: session.canvasId,
        content: swanMarkdown(open),
      });
      await say(
        `I revised the canvas for ${open.length === 1 ? 'your comment' : `${open.length} comments`}. I only added a new section, so the comments stay anchored.\nAsk a teammate to join from ${originLink(session)} and ask for day eight.`,
      );
    }
    await turn.status('active');
  });

const answerPipers = (context) =>
  runTurn(context, async (turn) => {
    turn.session.awaiting = null;
    await turn.status('processing');
    const instrument = /whistle/i.test(turn.text) ? 'tin whistles' : 'bagpipes';
    await turn.wait(1500);
    await turn.updateDiff(11);
    await turn.say(`🎶 Eleven pipers piping, on ${instrument}. Day eleven is in the Code tab.`);
    await finish(turn);
  });

const renameSession = (context) =>
  runTurn(context, async (turn) => {
    if (turn.session.awaiting === 'rename') turn.session.awaiting = null;
    await turn.status('processing');
    await turn.wait(1500);
    await turn.say("This session covers all twelve days now, so I've renamed it.");
    await turn.client.agents.sessions.rename({ channel_id: turn.session.channelId, title: sessionTitle });
    await finish(turn);
  });

const summaryOf = (session) =>
  session.day === 0
    ? 'Nothing yet. Say *next* to start with a partridge in a pear tree.'
    : Array.from({ length: session.day }, (_, index) => {
        const { day, gift, emoji } = giftFor(index + 1);
        return `${emoji} Day ${day}: ${gift}`;
      }).join('\n');

export { answerPipers, lastDay, renameSession, reviewCanvas, runDay, summaryOf };
