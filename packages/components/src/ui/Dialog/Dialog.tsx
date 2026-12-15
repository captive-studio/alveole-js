import { useTheme } from '@alveole/theme';
import { ContexteModale } from './ContexteModale';
import type { DialogProps } from './Dialog.types';
import { DialogFenetre } from './DialogFenetre';
import { DialogPanneau } from './DialogPanneau';
import { useMenusOuverts } from './useMenusOuverts';

/**
 * Une fenêtre posée au-dessus de l'écran, qui bloque le reste tant qu'elle est ouverte. Sur mobile,
 * elle devient un panneau glissant. Changer de forme remonte le contenu : une saisie à conserver
 * vit chez l'appelant.
 */
export const Dialog = (props: DialogProps) => {
  const { children, open, onClose, dismissible = true } = props;
  const { isVariant } = useTheme();
  const { estMenuOuvert, etaitOuvertAuPointeur, signalerMenu } = useMenusOuverts(open);
  const estRetenue = () => !dismissible || estMenuOuvert();
  const estClicRetenu = () => !dismissible || etaitOuvertAuPointeur();

  const fermer = () => {
    if (!estRetenue()) onClose();
  };

  const Vue = isVariant('mobile') ? DialogPanneau : DialogFenetre;

  return (
    <Vue {...props} estRetenue={estRetenue} estClicRetenu={estClicRetenu}>
      <ContexteModale.Provider value={{ estMenuOuvert, signalerMenu, fermer }}>{children}</ContexteModale.Provider>
    </Vue>
  );
};
