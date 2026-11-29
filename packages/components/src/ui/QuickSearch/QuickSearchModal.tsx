import React from 'react';
import { Modal, ScrollView, View } from 'react-native';
import { Typography } from '../../core/Typography';
import { ButtonIcon } from '../Button';
import { useStyles } from './QuickSearch.styles';

type QuickSearchModalProps = React.PropsWithChildren<{ open: boolean; label: string; onClose: () => void }>;

/** Sur mobile et tablette, la recherche prend tout l'ecran : le clavier virtuel en mange la moitie. */
export const QuickSearchModal = ({ open, label, onClose, children }: QuickSearchModalProps) => {
  const styles = useStyles();

  return (
    <Modal visible={open} animationType="slide" onRequestClose={onClose}>
      <View style={styles.pleinEcran}>
        <View style={styles.entete}>
          <Typography style={styles.titre}>{label}</Typography>
          <ButtonIcon icon="X" variant="tertiary" accessibilityLabel="Fermer la recherche" onPress={onClose} />
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.liste}>
          {children}
        </ScrollView>
      </View>
    </Modal>
  );
};
