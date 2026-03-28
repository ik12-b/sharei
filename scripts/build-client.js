const path = require("node:path");
const esbuild = require("esbuild");

// Bundle the renderer JS (includes Uppy) into a single browser-ready file.
async function main() {
  const projectRoot = path.resolve(__dirname, "..");
  const entry = path.join(projectRoot, "renderer", "app.js");
  const outFile = path.join(projectRoot, "renderer", "bundle.js");

  await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    format: "iife",
    platform: "browser",
    target: ["es2020"],
    outfile: outFile,
    sourcemap: true,
    minify: false,
    define: {
      "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV || "development"),
    },
  });
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

