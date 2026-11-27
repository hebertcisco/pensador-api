# Contributing

Thanks for helping improve Pensador API. Bug reports, documentation fixes,
tests, and focused pull requests are welcome.

## Development setup

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/hebertcisco/pensador-api.git
cd pensador-api
npm ci
cp .env.example .env
npm run dev
```

The app runs at `http://localhost:3000`. See the README for the supported
environment variables and API endpoints.

## Before opening a pull request

Run the checks relevant to your change:

```bash
npm test
npm run typecheck
npm run build
npm run format:check
```

Add or update Jest tests when changing behavior. Keep pull requests focused,
document user-visible changes, and do not include secrets or generated output.

## Pull requests and conduct

Open a pull request against `main` with a clear summary, motivation, and test
results. By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
For security vulnerabilities, use the private process in [SECURITY.md](SECURITY.md)
instead of a public issue.

## License

Contributions are published under the repository's [MIT license](LICENSE).
