const sessions = new Map();

const startSession = ({ channelId, originChannelId = null, ownerId, teamId, day = 0 }) => {
  const session = {
    channelId,
    originChannelId,
    ownerId,
    teamId,
    day,
    awaiting: null,
    eggs: Array(6).fill(false),
    canvasId: null,
    contextBar: { pr: false, ci: null, actions: false },
    controller: null,
    busy: false,
  };
  sessions.set(channelId, session);
  return session;
};

const findSession = (channelId) => sessions.get(channelId);

const clearSessions = () => sessions.clear();

export { clearSessions, findSession, startSession };
