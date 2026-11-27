# Pensador API

API open source em TypeScript que busca frases no Pensador usando o pacote
[`pensador-promise`](https://www.npmjs.com/package/pensador-promise).

[![CI](https://github.com/hebertcisco/pensador-api/actions/workflows/ci.yml/badge.svg)](https://github.com/hebertcisco/pensador-api/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Serviço público:** <https://pensador-api.vercel.app/>

## Uso

```bash
curl 'https://pensador-api.vercel.app/?term=Jesus%20Cristo&max=7'
```

`GET /?term=<busca>&max=<quantidade>` retorna `termoDePesquisa`, `total` e
`frases` (`autor` e `texto`). `term` é opcional; `max` assume 10 quando ausente
ou inválido.

`GET /status` retorna o estado do serviço, data e ambiente.

Use o serviço com moderação e respeite os limites do site de origem.

## Desenvolvimento

Requisitos: Node.js 20 ou superior e [Bun 1.4.4](https://bun.sh/).

```bash
git clone https://github.com/hebertcisco/pensador-api.git
cd pensador-api
bun install --frozen-lockfile
cp .env.example .env
bun run dev
```

O servidor local inicia em `http://localhost:3000`. As variáveis opcionais são
`PORT`, `DEFAULT_AUTHOR`, `BODY_PARSER_LIMIT` e `MORGAN_FORMAT`; seus padrões
estão descritos em `.env.example`.

```bash
bun run test         # testes Jest
bun run typecheck    # verificação TypeScript
bun run build        # compila para dist/
bun run start        # executa o build
```

## Deploy na Vercel

O entrypoint `src/index.ts` exporta a aplicação Express para detecção automática
pela Vercel; `vercel.json` mantém apenas o schema de configuração atual. Não é
necessário configurar variáveis de ambiente para os padrões. Configure `PORT`,
`DEFAULT_AUTHOR`, `BODY_PARSER_LIMIT` ou `MORGAN_FORMAT` apenas quando precisar
substituir os valores padrão.

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md),
o [Código de Conduta](CODE_OF_CONDUCT.md) e a [política de segurança](SECURITY.md).
O projeto é distribuído sob a licença [MIT](LICENSE).
