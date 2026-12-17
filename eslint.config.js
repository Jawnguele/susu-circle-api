import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    languageOptions: { globals: globals.node },
    rules: {
      // Express knows an error handler by its four arguments, so "next" has to stay.
      "no-unused-vars": ["error", { argsIgnorePattern: "^next$|^_" }],
      eqeqeq: "error",
      "prefer-const": "error",
    },
  },
  prettier,
];
