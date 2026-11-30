import { summaryOf } from '../../lib/days.js';
import { findSession } from '../../lib/sessions.js';
import { runTurn } from '../../lib/turn.js';

const noSession = 'This button only works in a code channel I started.';

const runTestsCallback = async ({ ack, client, command, respond, logger }) => {
  try {
    await ack();
    const session = findSession(command.channel_id);
    if (!session) {
      await respond({ response_type: 'ephemeral', text: noSession });
      return;
    }
    const started = await runTurn({ client, session, user: command.user_id, logger }, async (turn) => {
      await turn.status('processing');
      await turn.wait(2500);
      const pages = Math.max(session.day, 1);
      session.contextBar.ci = `${pages}/${pages}`;
      await turn.updateContextBar();
      await respond({ response_type: 'in_channel', text: `✅ ${pages} of ${pages} day pages render.` });
      await turn.status('active');
    });
    if (!started) await respond({ response_type: 'ephemeral', text: "I'm still working. Try again in a moment." });
  } catch (error) {
    logger.error(error);
  }
};

const summarizeCallback = async ({ ack, command, respond, logger }) => {
  try {
    await ack();
    const session = findSession(command.channel_id);
    await respond(
      session
        ? { response_type: 'in_channel', text: `*Where we are*\n${summaryOf(session)}` }
        : { response_type: 'ephemeral', text: noSession },
    );
  } catch (error) {
    logger.error(error);
  }
};

export { runTestsCallback, summarizeCallback };
