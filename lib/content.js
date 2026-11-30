import { giftFor, gifts } from './gifts.js';

const repo = { key: 'repo', label: 'north-pole/advent-site', icon: 'folder' };
const branch = { key: 'branch', label: 'agent/twelve-days', icon: 'branch' };

const contextBarActions = { runTests: 'run-tests', summarize: 'summarize' };

const contextBarItems = ({ pr, ci, actions }) => [
  repo,
  branch,
  ...(pr ? [{ key: 'pr', label: 'PR #12 is open', icon: 'hierarchy' }] : []),
  ...(actions
    ? [
        {
          key: contextBarActions.runTests,
          label: ci ? `Rerun · ${ci}` : 'Run tests',
          icon: 'terminal',
          item_type: 'action',
        },
        { key: contextBarActions.summarize, label: 'Summarize', icon: 'search', item_type: 'action' },
      ]
    : []),
];

const dayPath = (day) => `src/days/day-${String(day).padStart(2, '0')}.html`;

const dayDiff = (day) => {
  const { ordinal, item, emoji } = giftFor(day);
  const path = dayPath(day);
  const items = Array.from({ length: day }, (_, index) => `+    <li>${emoji} ${item} ${index + 1}</li>`);
  return [
    `diff --git a/${path} b/${path}`,
    `--- a/${path}`,
    `+++ b/${path}`,
    `@@ -1,4 +1,${items.length + 5} @@`,
    ` <section class="day" id="day-${day}">`,
    `   <h2>On the ${ordinal} day of Christmas</h2>`,
    '-  <p>Coming soon</p>',
    '+  <ul class="gifts">',
    ...items,
    '+  </ul>',
    ' </section>',
  ].join('\n');
};

const diffThrough = (day) =>
  gifts
    .slice(0, day)
    .map((gift) => dayDiff(gift.day))
    .join('\n');

const ringsPage = (rings) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Five golden rings</title>
<style>
  body { margin: 0; font-family: Georgia, serif; background: #fdf8f0; color: #3b1a3d; text-align: center; padding: 48px 16px; }
  .kicker { font: 700 12px/1 system-ui, sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: #a8740f; }
  h1 { font-weight: 400; margin: 12px 0 8px; }
  .gift { font: italic 16px Georgia, serif; color: #7a6a58; margin: 0 0 28px; }
  .rings { display: flex; gap: 18px; justify-content: center; }
  .ring { width: 44px; height: 44px; border-radius: 50%; border: 3px dashed #e5d6b8; }
  .ring.on { border: 8px solid #e3b23c; width: 32px; height: 32px; }
  p { font: 14px system-ui, sans-serif; color: #7a6a58; margin-top: 24px; }
</style>
</head>
<body>
  <div class="kicker">North Pole advent calendar</div>
  <h1>On the fifth day of Christmas</h1>
  <div class="gift">My true love gave to me: five in-place updates</div>
  <div class="rings">${Array.from({ length: 5 }, (_, index) => `<span class="ring${index < rings ? ' on' : ''}"></span>`).join('')}</div>
  <p>${rings === 0 ? 'No updates yet' : `Update ${rings} of 5`} · golden rings</p>
</body>
</html>`;

const eggBlocks = ({ channelId, eggs }) => [
  { type: 'header', text: { type: 'plain_text', text: 'Six geese a-laying' } },
  { type: 'section', text: { type: 'mrkdwn', text: 'Mark each egg as it lands.' } },
  ...eggs.map((laid, index) =>
    laid
      ? { type: 'section', text: { type: 'mrkdwn', text: `🥚 *Goose ${index + 1}* · egg laid ✓` } }
      : {
          type: 'section',
          text: { type: 'mrkdwn', text: `🪿 *Goose ${index + 1}* · still laying` },
          accessory: {
            type: 'button',
            action_id: 'lay_egg',
            text: { type: 'plain_text', text: 'Mark laid' },
            value: JSON.stringify({ channelId, index }),
          },
        },
  ),
  {
    type: 'context',
    elements: [{ type: 'mrkdwn', text: `${eggs.filter(Boolean).length} of ${eggs.length} eggs laid` }],
  },
];

const swanNames = ['Odette', 'Lohengrin', 'Odile', 'Cygnus', 'Leda', 'Bianca', 'Zeus'];

const swanMarkdown = (comments = []) =>
  [
    ...swanNames.map((name, index) => `- 🦢 **Swan ${index + 1}** · ${name}`),
    ...(comments.length > 0
      ? ['', '## Notes from review', ...comments.map((comment) => `- On "${comment.quoted_text}": ${comment.text}`)]
      : []),
  ].join('\n');

const tabLinkBlocks = ({ channelId, tabId, before, after }) => [
  {
    type: 'rich_text',
    elements: [
      {
        type: 'rich_text_section',
        elements: [
          { type: 'text', text: before },
          { type: 'channel', channel_id: channelId, tab_id: tabId },
          { type: 'text', text: after },
        ],
      },
    ],
  },
];

const nextDayActionId = 'next_day';

const nextDayBlocks = ({ channelId, day }) => [
  {
    type: 'actions',
    elements: [
      {
        type: 'button',
        action_id: nextDayActionId,
        text: { type: 'plain_text', text: `Next: day ${day}` },
        value: JSON.stringify({ channelId, day }),
      },
    ],
  },
];

const pickedDayBlocks = ({ user, day }) => [
  { type: 'context', elements: [{ type: 'mrkdwn', text: `➡️ <@${user}> picked day ${day}` }] },
];

export {
  contextBarActions,
  contextBarItems,
  dayDiff,
  diffThrough,
  eggBlocks,
  nextDayActionId,
  nextDayBlocks,
  pickedDayBlocks,
  ringsPage,
  swanMarkdown,
  swanNames,
  tabLinkBlocks,
};
