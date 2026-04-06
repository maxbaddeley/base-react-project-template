# Setup Notes

## Project Initialization

- `npm create vite@latest` (TypeScript, React compiler)
- `git init`
- `git push` to origin repo

## Testing Setup

- `npm install -D vitest`
- Create test script
- Create happy test
- `npm run test -- happy.test.tsx`

## Code Formatting

- `npm install --save-dev --save-exact prettier`
- Add `.prettierrc` file
- Configure VS Code: Enable format on save and set Prettier as formatter

## Git Hooks & Linting

- `npm install --save-dev husky lint-staged`
- Add `lint-staged` to `package.json`
- Add `npx lint-staged` to husky pre-commit hook
- `npm i -D eslint-config-prettier`
- Add `eslintConfigPrettier` to `eslint.config.js`

## Styling & Components

- Add global styles
- Configure path aliasing in TypeScript and Vite config (`@/x` convention)
- Create component folder with export conventions
- Add example Button component using CSS modules and global styles

## References

- https://vite.dev/
- https://vitest.dev/guide/
- https://prettier.io/docs/install
- https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x
- https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom
- https://www.eslint-react.xyz/docs/getting-started/typescript
