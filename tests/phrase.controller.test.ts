import type { Request, Response } from 'express';
import pensador from 'pensador-promise';

import phraseController from '../src/modules/controllers/phrase.controller';

jest.mock('pensador-promise', () => jest.fn());

const search = jest.mocked(pensador);

describe('PhraseController', () => {
  const json = jest.fn();
  const status = jest.fn().mockReturnValue({ json });
  const response = { status, json } as unknown as Response;

  beforeEach(() => {
    search.mockResolvedValue({
      searchTerm: 'frases_de_teste',
      total: 1,
      phrases: [{ author: 'Pessoa', text: 'Uma frase.' }],
    });
  });

  it('returns phrases and uses the requested term and limit', async () => {
    await phraseController.read(
      { query: { term: 'teste', max: '3' } } as unknown as Request,
      response
    );

    expect(search).toHaveBeenCalledWith({ term: 'teste', max: 3 });
    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith({
      termoDePesquisa: 'frases_de_teste',
      total: 1,
      frases: [{ autor: 'Pessoa', texto: 'Uma frase.' }],
    });
  });

  it('uses defaults when query values are missing or invalid', async () => {
    await phraseController.read(
      { query: { term: ['invalid'], max: '0' } } as unknown as Request,
      response
    );

    expect(search).toHaveBeenCalledWith({ term: 'Jesus Cristo', max: 10 });
  });

  it('uses the default term for an empty string and rejects a nonnumeric limit', async () => {
    await phraseController.read(
      { query: { term: '', max: 'not-a-number' } } as unknown as Request,
      response
    );

    expect(search).toHaveBeenCalledWith({ term: 'Jesus Cristo', max: 10 });
  });

  it('uses defaults when query parameters are absent', async () => {
    await phraseController.read(
      { query: {} } as unknown as Request,
      response
    );

    expect(search).toHaveBeenCalledWith({ term: 'Jesus Cristo', max: 10 });
  });
});
