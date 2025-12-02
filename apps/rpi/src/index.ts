import { startJazzPeer } from "./jazz";

const main = async () => {

  const workerHandle = await startJazzPeer();

  // TODO: implement graceful shutdown
  // registerShutdown(async () => {
  //   console.log("Stopping Jazz worker");
  //   try {
  //     await workerHandle.shutdownWorker();
  //   } catch (error) {
  //     console.error(error);
  //   }
  // });
};

main().catch((error) => {
  console.error("Fatal error in RPi worker", error);
  process.exit(1);
});
