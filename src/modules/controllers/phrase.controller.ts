import pensador from 'pensador-promise';
import type { Request, Response } from 'express';

import { DEFAULT_AUTHOR } from '../../shared/constants';
import type { ResultInterface } from '../../shared/interfaces';

export class PhraseController {
  public async read(req: Request, res: Response): Promise<void> {
    const max = Number.parseInt(String(req.query.max ?? ''), 10);
    const term = typeof req.query.term === 'string' ? req.query.term : undefined;

    const phrase: ResultInterface = await pensador({
      term: term || DEFAULT_AUTHOR || 'Jesus Cristo',
      max: Number.isFinite(max) && max > 0 ? max : 10,
    });
    const result = {
      termoDePesquisa: phrase.searchTerm,
      total: phrase.total,
      frases: phrase.phrases.map((phrase) => {
        return {
          autor: phrase.author,
          texto: phrase.text,
        };
      }),
    };

    res.status(200);
    res.json(result);
  }
}
export default new PhraseController();
