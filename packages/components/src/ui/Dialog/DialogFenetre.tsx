import React from 'react';
import { Platform, ScrollView } from 'react-native';
import { Dialog as TamaguiDialog } from 'tamagui';
import { useAnimer } from '../../core/animation/animer';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { ButtonIcon } from '../Button';
import { Divider } from '../Divider';
import { largeurs, useStyles } from './Dialog.styles';
import type { DialogProps, DialogVueProps } from './Dialog.types';

// En natif, rien ne place la fenêtre au-dessus d'un BottomSheet déjà ouvert ; le web le fait seul.
const NIVEAU = Platform.OS === 'web' ? undefined : 100_000;

const fondu = { opacity: '1 enter:0 exit:0' } as const;
// La fenêtre monte de 12 px en apparaissant.
const montee = { ...fondu, y: '0 enter:12 exit:12' } as const;

type EnteteProps = Pick<DialogProps, 'title' | 'subtitle' | 'dismissible' | 'onClose'>;

const DialogEntete = ({ title, subtitle, dismissible, onClose }: EnteteProps) => {
  const styles = useStyles();
  return (
    <Box tag="dialog-header" style={styles.entete}>
      <Box style={styles.titres}>
        <TamaguiDialog.Title asChild>
          <Typography tag="h2" style={styles.titre}>
            {title}
          </Typography>
        </TamaguiDialog.Title>
        {subtitle && (
          <TamaguiDialog.Description asChild>
            <Typography tag="p" style={styles.sousTitre}>
              {subtitle}
            </Typography>
          </TamaguiDialog.Description>
        )}
      </Box>
      {dismissible && <ButtonIcon icon="X" variant="tertiary" accessibilityLabel="Fermer" onPress={onClose} />}
    </Box>
  );
};

/** La modale à partir de la tablette : une fenêtre centrée. */
export const DialogFenetre = (props: DialogVueProps) => {
  const { open, onClose, estRetenue, estClicRetenu, title, subtitle, children, footer } = props;
  const { size = 'md', dismissible = true } = props;
  const styles = useStyles();
  // Sortie plus brève que l'entrée.
  const animation = useAnimer()(open ? 'enter' : 'exit');

  // Annuler l'événement, et non ignorer `onOpenChange` : Tamagui tiendrait sinon la modale pour
  // fermée, et n'émettrait plus rien à la fermeture suivante.
  const retenirSi = (estRetenu: () => boolean) => (evenement: { cancel: () => void }) => {
    if (estRetenu()) evenement.cancel();
  };

  // Tamagui ne rend le focus qu'à son propre `Dialog.Trigger`, que la modale n'utilise pas.
  const ouvreur = React.useRef<Element | null>(null);
  const retenirLOuvreur = () => {
    ouvreur.current = document.activeElement;
  };
  const rendreLeFocus = () => {
    if (ouvreur.current instanceof HTMLElement) ouvreur.current.focus();
  };

  return (
    <TamaguiDialog modal open={open} onOpenChange={ouvert => !ouvert && onClose()}>
      <TamaguiDialog.Portal zIndex={NIVEAU}>
        {/* Sur le web, Tamagui ferme déjà au clic hors de la fenêtre. */}
        <TamaguiDialog.Overlay
          {...fondu}
          {...animation}
          style={styles.overlay}
          onPress={Platform.OS === 'web' || !dismissible ? undefined : onClose}
        />
        <TamaguiDialog.Content
          {...montee}
          {...animation}
          onEscapeKeyDown={retenirSi(estRetenue)}
          onInteractOutside={retenirSi(estClicRetenu)}
          onOpenAutoFocus={retenirLOuvreur}
          onCloseAutoFocus={rendreLeFocus}
          style={{ ...styles.fenetre, width: largeurs[size] }}
        >
          <DialogEntete title={title} subtitle={subtitle} dismissible={dismissible} onClose={onClose} />
          <Divider />
          {/* Atteignable au clavier, sans quoi un long texte sans champ ne défilerait pas. */}
          <ScrollView
            tabIndex={0}
            keyboardShouldPersistTaps="handled"
            style={styles.corps}
            contentContainerStyle={styles.contenu}
          >
            {children}
          </ScrollView>
          {footer && (
            <>
              <Divider />
              <Box tag="dialog-footer" style={styles.pied}>
                {footer}
              </Box>
            </>
          )}
        </TamaguiDialog.Content>
      </TamaguiDialog.Portal>
    </TamaguiDialog>
  );
};
