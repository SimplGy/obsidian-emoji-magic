// Runs the same lint Obsidian's plugin reviewers use: eslint-plugin-obsidianmd.
// `npm run lint`
import { defineConfig, globalIgnores } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  // Build output, the Node release script, and the vendored upstream
  // emoji-magic sources (synced from SimplGy/emoji-magic) are not plugin code.
  globalIgnores(["node_modules", "dist", "main.js", "version-bump.mjs", "lib"]),
  ...obsidianmd.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ["eslint.config.*", "rollup.config.*"],
        },
      },
    },
    rules: {
      // Fire-and-forget is deliberate here (clipboard write, file rename,
      // saveData); `void` prefixes are not wanted, so this rule is off.
      "@typescript-eslint/no-floating-promises": "off",
    },
  },
]);
