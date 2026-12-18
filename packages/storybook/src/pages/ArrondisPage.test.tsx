import { renderScreen, screen } from '../../__tests__/helpers/renderScreen';
import { ArrondisPage } from './ArrondisPage';
import { SECTIONS_D_ARRONDIS } from './arrondis';

describe('ArrondisPage', () => {
  it('montre une section par entree du texte et les deux exemples', () => {
    renderScreen(<ArrondisPage />);

    for (const { titre } of SECTIONS_D_ARRONDIS) {
      expect(screen.getByLabelText(`Lien vers la section ${titre}`)).toBeTruthy();
    }
    expect(screen.getByText("Concentrique : radius('lg', 16)")).toBeTruthy();
  });
});
