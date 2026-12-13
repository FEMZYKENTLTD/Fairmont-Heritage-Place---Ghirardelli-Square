import { defineConfig } from "@playwright/test";
import chromium from "@sparticuz/chromium";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliDecompressSync } from "node:zlib";
import { execFileSync } from "node:child_process";
// Use the npm-distributed browser and its bundled NSS libraries in this restricted Linux sandbox.
const libraryDir = join(tmpdir(), "fairmont-browser-libraries");
if (process.platform === "linux") {
  mkdirSync(libraryDir, { recursive: true });
  const root = dirname(
    dirname(fileURLToPath(import.meta.resolve("@sparticuz/chromium"))),
  );
  const archive = join(libraryDir, "libraries.tar");
  writeFileSync(
    archive,
    brotliDecompressSync(readFileSync(join(root, "bin/al2023.tar.br"))),
  );
  execFileSync("tar", ["xf", archive, "-C", libraryDir]);
}
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: {
    baseURL: "http://localhost:4173",
    launchOptions:
      process.platform === "linux"
        ? {
            executablePath: await chromium.executablePath(),
            args: chromium.args,
            env: {
              ...process.env,
              LD_LIBRARY_PATH: `${libraryDir}/lib:${process.env.LD_LIBRARY_PATH ?? ""}`,
            },
          }
        : {},
  },
  webServer: {
    command: "npm run dev -- --port 4173",
    url: "http://localhost:4173",
    reuseExistingServer: true,
  },
  reporter: "list",
});
