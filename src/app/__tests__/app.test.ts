import type { AddressInfo } from 'node:net';
import { once } from 'node:events';
import { createServer, type Server } from 'node:http';

import pensador from 'pensador-promise';
import application from '../../';

jest.mock('pensador-promise', () => jest.fn());

const search = jest.mocked(pensador);

describe('HTTP application', () => {
  let server: Server;
  let baseUrl: string;

  beforeAll(async () => {
    server = createServer(application);
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const address = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    server.close();
    await once(server, 'close');
  });

  beforeEach(() => {
    search.mockResolvedValue({
      searchTerm: 'Pessoa',
      total: 1,
      phrases: [{ author: 'Pessoa', text: 'Uma frase.' }],
    });
  });

  it('serves phrase search through the configured middleware and route', async () => {
    const response = await fetch(`${baseUrl}/?term=Pessoa&max=2`);

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/json');
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
    expect(await response.json()).toEqual({
      termoDePesquisa: 'Pessoa',
      total: 1,
      frases: [{ autor: 'Pessoa', texto: 'Uma frase.' }],
    });
    expect(search).toHaveBeenCalledWith({ term: 'Pessoa', max: 2 });
  });

  it('serves status with local AWS defaults when environment values are absent', async () => {
    const previousRegion = process.env.AWS_REGION;
    const previousVersion = process.env.AWS_LAMBDA_FUNCTION_VERSION;
    delete process.env.AWS_REGION;
    delete process.env.AWS_LAMBDA_FUNCTION_VERSION;

    try {
      const response = await fetch(`${baseUrl}/status`);
      const result = await response.json();

      expect(response.status).toBe(200);
      expect(result).toEqual({
        status: 'online',
        date: expect.any(String),
        environment: process.env.NODE_ENV,
        aws: { region: 'local', function_version: 'local' },
      });
    } finally {
      if (previousRegion === undefined) delete process.env.AWS_REGION;
      else process.env.AWS_REGION = previousRegion;
      if (previousVersion === undefined)
        delete process.env.AWS_LAMBDA_FUNCTION_VERSION;
      else process.env.AWS_LAMBDA_FUNCTION_VERSION = previousVersion;
    }
  });

  it('uses configured AWS values in status response', async () => {
    process.env.AWS_REGION = 'sa-east-1';
    process.env.AWS_LAMBDA_FUNCTION_VERSION = '42';

    const response = await fetch(`${baseUrl}/status/`);
    const result = await response.json();

    expect(result.aws).toEqual({ region: 'sa-east-1', function_version: '42' });
    delete process.env.AWS_REGION;
    delete process.env.AWS_LAMBDA_FUNCTION_VERSION;
  });
});
