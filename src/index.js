const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");
const manifest = require("./manifest");
const { findStreams } = require("./services/stream-manager");

const builder = new addonBuilder(manifest);

builder.defineStreamHandler(async (args) => {
  if (args.type !== "series") return { streams: [] };
  const streams = await findStreams(args);
  return { streams, cacheMaxAge: 60 };
});

const port = Number(process.env.PORT || 7000);
serveHTTP(builder.getInterface(), { port });
console.log(`NEXUS listo en http://localhost:${port}/manifest.json`);
