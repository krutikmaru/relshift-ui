# Relshift UI

Open-source React components, blocks and screens that you and your coding agent can install with one command. Components are distributed through a [shadcn](https://ui.shadcn.com)-compatible registry, so you get the source code in your project and own it.

> **Early development.** The first component, Button, is available. More are on the way.

## Use a component

You need a React project with Tailwind CSS v4 and shadcn set up (`pnpm dlx shadcn@latest init`).

```bash
pnpm dlx shadcn@latest add http://localhost:3000/r/button.json
```

The registry isn't deployed yet. Until it is, run this repository locally (see below) to serve it at `http://localhost:3000`.

## Built for agents

- Every docs page is also served as Markdown at `<page>.md`.
- `/llms.txt` and `/llms-full.txt` give agents the whole documentation.
- It works with the shadcn MCP server (`pnpm dlx shadcn@latest mcp init`).

## Develop

You need Node 24 and pnpm.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

| Path | Contents |
| --- | --- |
| `src/registry/ui/` | Component source |
| `registry.json` | Registry index |
| `content/docs/` | Docs pages (MDX) |
| `src/app/` | Site routes |

`pnpm build` builds the registry into `public/r/` and then builds the site.

## License

[MIT](./LICENSE)
