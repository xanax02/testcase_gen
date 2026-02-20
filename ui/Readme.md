# Testcase Generation

## Installation and Setup Instruction.

Clone down this repository. You will need `node` and `npm` installed globally on
your machine.

Installation:

```sh
npm ci
```

Start Server:

```sh
PROXY_TARGET = <backend_staging_link> npm start
```

Visit App: http://localhost:3000/

## Code push Best practices.

Do these before pushing the code

- Run linter `npm run lint`
- Run formatter `npm run format`
- Rebase your branch with master
- You are ready to push!
