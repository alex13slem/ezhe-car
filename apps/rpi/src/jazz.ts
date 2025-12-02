import { startWorker } from "jazz-tools/worker";


export const startJazzPeer = async () => {
  const handle = await startWorker({
  });

  handle.subscribeToConnectionChange((connected) => {
    // TODO:
  });

  await handle.waitForConnection().catch((error) => {
    // TODO:
  });

  return handle;
};
