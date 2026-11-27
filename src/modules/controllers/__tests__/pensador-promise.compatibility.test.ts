import extractHTML from 'pensador-promise/lib/utils/extractHTML';

describe('pensador-promise Cheerio compatibility', () => {
  it('extracts phrases with the installed Cheerio version', async () => {
    await expect(
      extractHTML(
        '<article class="thought-card"><a>Autor</a><p>Uma frase.</p></article>'
      )
    ).resolves.toEqual({
      phrases: [{ author: 'Autor', text: 'Uma frase.' }],
      next: false,
    });
  });
});
