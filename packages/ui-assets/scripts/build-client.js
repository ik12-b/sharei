const path = require("node:path");
const esbuild = require("esbuild");

// Bundle the renderer JS (includes Uppy) into a single browser-ready file.
async function main() {
  const projectRoot = path.resolve(__dirname, "..");
  const entry = path.resolve(projectRoot, "renderer/app.js");
  const outFile = path.resolve(projectRoot, "renderer/bundle.js");

  const isProd = process.argv.includes("--production");

  await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    format: "iife",
    platform: "browser",
    target: ["es2020"],
    outfile: outFile,
    sourcemap: !isProd,
    minify: isProd,
    define: {
      "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV || "development"),
    },
  });
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

