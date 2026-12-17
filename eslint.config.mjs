import next from "eslint-config-next/core-web-vitals";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import drizzle from "eslint-plugin-drizzle";
import jestDom from "eslint-plugin-jest-dom";
import testingLibrary from "eslint-plugin-testing-library";

const typedFiles = ["**/*.{ts,tsx}"];
const testFiles = ["tests/**/*.{ts,tsx}"];

const config = [
  ...next,
  ...[
    ...tsPlugin.configs["flat/recommended-type-checked"],
    ...tsPlugin.configs["flat/stylistic-type-checked"],
  ].map((config) => ({ ...config, files: config.files ?? typedFiles })),
  { ...testingLibrary.configs["flat/react"], files: testFiles },
  { ...jestDom.configs["flat/recommended"], files: testFiles },
  {
    files: typedFiles,
    languageOptions: { parser: tsParser, parserOptions: { project: true } },
    plugins: { drizzle },
    rules: {
      "@typescript-eslint/array-type": "off",
      "@typescript-eslint/consistent-type-definitions": "off",
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        {
          "prefer": "type-imports",
          "fixStyle": "inline-type-imports"
        }
      ],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          "argsIgnorePattern": "^_"
        }
      ],
      "@typescript-eslint/require-await": "off",
      "@typescript-eslint/no-misused-promises": [
        "error",
        {
          "checksVoidReturn": {
            "attributes": false
          }
        }
      ],
      "drizzle/enforce-delete-with-where": [
        "error",
        {
          "drizzleObjectName": [
            "db",
            "ctx.db"
          ]
        }
      ],
      "drizzle/enforce-update-with-where": [
        "error",
        {
          "drizzleObjectName": [
            "db",
            "ctx.db"
          ]
        }
      ]
    },
  },
];

export default config;
