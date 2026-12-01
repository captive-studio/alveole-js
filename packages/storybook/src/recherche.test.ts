import { pagesCherchees } from './recherche';

const pages = (...titres: string[]) => titres.map(title => ({ title }));

describe('pagesCherchees', () => {
  it('garde TextInput parmi les huit résultats quand beaucoup de titres contiennent « Input »', () => {
    const catalogue = pages(
      'DateInput',
      'DateRangeInput',
      'DurationInput',
      'FileInput',
      'InputButtonAdornment',
      'InputHeading',
      'NumberInput',
      'OtpInput',
      'PriceInput',
      'TextInput',
      'TextInputArray',
      'TextareaInput',
      'TimeInput',
      'TimeRangeInput',
    );

    expect(pagesCherchees(catalogue, 'Input').map(p => p.title)).toContain('TextInput');
  });

  it('place les titres qui commencent par la saisie en premier', () => {
    expect(pagesCherchees(pages('TextInput', 'InputHeading'), 'input')[0].title).toBe('InputHeading');
  });

  it('ignore les accents et la casse', () => {
    expect(pagesCherchees(pages('Tokens sémantiques'), 'SEMANT')).toHaveLength(1);
  });

  it('ne rend rien pour une saisie vide', () => {
    expect(pagesCherchees(pages('Button'), '  ')).toEqual([]);
  });
});
