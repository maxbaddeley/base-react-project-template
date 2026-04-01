npm create vite@latest (typescript, react complier)
git init
git push to origin repo
npm install -D vitest
-create test script
-create happy test
-npm run test -- happy.test.tsx
npm install --save-dev --save-exact prettier
add prettierrc file
(manual setting in ctrl+, vs code add format on save and formatter to prettier)
npm install --save-dev husky lint-staged
add lint-staged to package.json
add npx lint-staged to husky
npm i -D eslint-config-prettier
add eslintConfigPrettier to eslint.config.js

added global styles
add aliasing to typescript and vite config to use '@/x' convention
add component folder with convention to export components
add example of button component using css module and global styles

//references
https://vite.dev/
https://vitest.dev/guide/
https://prettier.io/docs/install
https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x
https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom
https://www.eslint-react.xyz/docs/getting-started/typescript
