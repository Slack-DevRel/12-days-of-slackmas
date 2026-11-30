const isCodeChannel = async (client, channel) => {
  const { channel: info } = await client.conversations.info({ channel });
  return info?.properties?.record_channel?.record_type === 'agent_channel';
};

export { isCodeChannel };
