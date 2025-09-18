import { dirname } from "path"
import { fileURLToPath } from "url"
import { FlatCompat } from "@eslint/eslintrc"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname
})

export default [
  ...compat.extends(
    "plugin:react/recommended",
    "next/core-web-vitals"
  ),
  {
    settings: {
      "import/resolver": {
        typescript: {
          project: "./tsconfig.json"
        }
      }
    },
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts"
    ],
    // custom overrides
    rules: {

      // commas
      "comma-dangle": ["error", "never"],
      "linebreak-style": 0,

      // objects
      "object-curly-newline": 0,
      "object-shorthand": 0,
      "object-curly-spacing": ["error", "always", { objectsInObjects: false }],

      // imports / exports
      "import/prefer-default-export": 0,

      // functions
      "space-before-function-paren": ["error", "never"],
      "prefer-arrow-callback": 0,

      // returns
      "arrow-body-style": 0,
      "consistent-return": 0,

      // ternaries & expressions
      "no-nested-ternary": 0,
      "no-unused-expressions": 0,

      // misc
      "no-param-reassign": 0,
      "no-underscore-dangle": 0,
      indent: ["error", 2],
      "lines-around-comment": ["error", { beforeBlockComment: true }],

      // React JSX
      "react/jsx-filename-extension": [1, { extensions: [".js", ".jsx", ".ts", ".tsx"] }],
      "react/jsx-curly-spacing": [2, { when: "always", children: true }],
      "react/jsx-closing-bracket-location": [2, "line-aligned"],
      "react/jsx-props-no-spreading": 0
    }
  }
]
