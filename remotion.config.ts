/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { existsSync } from "node:fs";
import { Config } from "@remotion/cli/config";

// This sandbox blocks Remotion's normal Chrome Headless Shell auto-download,
// so reuse the Playwright-managed Chromium that's already preinstalled here.
const sandboxChromium =
  "/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell";
if (existsSync(sandboxChromium)) {
  Config.setBrowserExecutable(sandboxChromium);
}

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
