import React from 'react';
import { useWindowDimensions, View } from 'react-native';
import { Sheet as TamaguiSheet } from 'tamagui';
import { Box } from '../../core/Box';
import { BottomSheet } from '../BottomSheet';
import { useStyles } from './Dialog.styles';
import type { DialogVueProps } from './Dialog.types';

// Laisse à l'écran l'en-tête, le pied et un bout du voile quand le contenu est long. La réserve
// prend le relais sur un téléphone en paysage.
const PART_DU_CORPS = 0.6;
const RESERVE = 220;

/** Le clavier rétrécit la fenêtre sur le web : le panneau doit monter avec lui, pas se tasser. */
const useHauteurSansClavier = () => {
  const { width, height } = useWindowDimensions();
  const [taille, setTaille] = React.useState({ width, height });
  if (width !== taille.width || height > taille.height) setTaille({ width, height });
  return taille.height;
};

/**
 * Le panneau reste monté une fois fermé, contrairement à la fenêtre : sans cette clé, une saisie
 * abandonnée réapparaîtrait à la réouverture sur mobile seulement.
 */
const useNumeroDOuverture = (open: boolean) => {
  const [etat, setEtat] = React.useState({ open, numero: open ? 1 : 0 });
  if (etat.open !== open) setEtat({ open, numero: etat.numero + (open ? 1 : 0) });
  return etat.numero;
};

/** La modale sur mobile : un panneau glissant à la hauteur de son contenu. */
export const DialogPanneau = (props: DialogVueProps) => {
  const { open, onClose, estRetenue, estClicRetenu, title, subtitle, children, footer, dismissible } = props;
  const styles = useStyles();
  const hauteur = useHauteurSansClavier();
  const [hauteurDuContenu, setHauteurDuContenu] = React.useState<number>();
  const maxHeight = Math.min(hauteur * PART_DU_CORPS, hauteur - RESERVE);
  const numero = useNumeroDOuverture(open);

  return (
    <BottomSheet
      fitContent
      moveOnKeyboardChange
      open={open}
      setOpen={ouvert => !ouvert && onClose()}
      title={title}
      subtitle={subtitle}
      footer={footer}
      dismissible={dismissible}
      retenue={{ echap: estRetenue, clic: estClicRetenu }}
    >
      {/* Clavier ouvert, Tamagui donne au ScrollView la hauteur du panneau entier : ce cadre, à la
          hauteur du contenu, le ramène à sa place. */}
      <Box style={{ height: hauteurDuContenu, maxHeight }}>
        <TamaguiSheet.ScrollView
          // Tamagui pose 7 px de marge, qui décaleraient le corps sous le titre.
          padding={0}
          flexShrink={1}
          // Atteignable au clavier, sans quoi un long texte sans champ ne défilerait pas.
          tabIndex={0}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.contenuMobile} onLayout={e => setHauteurDuContenu(e.nativeEvent.layout.height)}>
            {numero > 0 && <React.Fragment key={numero}>{children}</React.Fragment>}
          </View>
        </TamaguiSheet.ScrollView>
      </Box>
    </BottomSheet>
  );
};
