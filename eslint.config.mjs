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
  {
    // src/search_modal.ts imports the vendored upstream emoji-magic lib, which
    // is plain JS with no typings, so these type-aware rules cannot resolve it.
    // The imports are left as they are rather than renamed or re-cast.
    files: ["src/search_modal.ts"],
    rules: {
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-call": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unsafe-return": "off",
    },
  },
]);
