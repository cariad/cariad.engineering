import { execFileSync } from "node:child_process";
import { join } from "node:path";

const goTemplatePluginInstall = execFileSync(
  "mise",
  [
    "where",
    "npm:prettier-plugin-go-template",
  ],
  {
    encoding: "utf8",
  },
).trim();

const multilineArraysPluginInstall = execFileSync(
  "mise",
  [
    "where",
    "npm:prettier-plugin-multiline-arrays",
  ],
  {
    encoding: "utf8",
  },
).trim();

/** @type {import("prettier").Config} */
export default {
  multilineArraysWrapThreshold: 0,
  plugins: [
    join(
      goTemplatePluginInstall,
      "node_modules",
      "prettier-plugin-go-template",
      "lib",
      "index.js",
    ),
    join(
      multilineArraysPluginInstall,
      "node_modules",
      "prettier-plugin-multiline-arrays",
      "dist",
      "index.js",
    ),
  ],
  overrides: [
    {
      files: [
        "*.html",
      ],
      options: {
        parser: "go-template",
      },
    },
    {
      files: [
        "*.json",
      ],
      options: {
        parser: "json-stringify",
      },
    },
  ],
};
