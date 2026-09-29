# Oriel

A new Oriel application. The framework itself lives in [`@orieljs/framework`](https://www.npmjs.com/package/@orieljs/framework).

## Getting started

Requires Node.js 22+ (or Bun 1.2+) and pnpm.

    pnpm install
    cp .env.example .env
    node oriel key:generate
    node oriel migrate
    node oriel serve

Then open http://localhost:8000.

## Tests

    node oriel test
    pnpm test:bun    # the same suite on Bun

## License

Apache-2.0. See `LICENSE` and `NOTICE`.
