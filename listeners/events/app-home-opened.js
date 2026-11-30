const homeBlocks = [
  { type: 'header', text: { type: 'plain_text', text: 'The twelve days of Slack Code 🎄' } },
  {
    type: 'section',
    text: {
      type: 'mrkdwn',
      text: 'I build an advent page in a code channel, one verse at a time, and show a different Slack Code feature each day.',
    },
  },
  {
    type: 'section',
    text: {
      type: 'mrkdwn',
      text: '*To start*, mention me in any channel I belong to:\n`@true-love build the advent page`',
    },
  },
  {
    type: 'section',
    text: {
      type: 'mrkdwn',
      text: '*In the code channel*, click *Next* or say *next* for the next day, or say *day 5* to jump to one. No @-mention needed.',
    },
  },
  {
    type: 'context',
    elements: [{ type: 'mrkdwn', text: 'Everything is scripted. No AI model or repository is involved.' }],
  },
];

const appHomeOpenedCallback = async ({ client, event, logger }) => {
  if (event.tab !== 'home') return;

  try {
    await client.views.publish({
      user_id: event.user,
      view: { type: 'home', blocks: homeBlocks },
    });
  } catch (error) {
    logger.error(error);
  }
};

export { appHomeOpenedCallback, homeBlocks };
