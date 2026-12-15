import React from 'react';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { Story } from '../../type';
import { Button } from '../Button';
import { FormControl, TextInput } from '../FormControl';
import { Select } from '../Select';
import { Dialog } from './Dialog';
import { useStyles } from './Dialog.styles';
import type { DialogSize } from './Dialog.types';

export default {
  title: 'Dialog',
  tags: ['ui'],
  experimental: true,
  description:
    'Modale : une fenêtre posée au-dessus de l’écran, qui bloque le reste tant qu’elle est ouverte. Sur mobile, elle devient un panneau glissant.',
  component: Dialog,
  styleFn: useStyles,
} satisfies Story;

export const Default = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <Box flexDirection="row">
      <Button title="Ouvrir la modale" variant="primary" onPress={() => setOpen(true)} />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Proposition commerciale"
        subtitle="Devis n°16100"
        footer={<Button title="Valider" variant="primary" onPress={() => setOpen(false)} />}
      >
        <Typography>Vérifiez les informations avant de générer le document.</Typography>
      </Dialog>
    </Box>
  );
};

export const Sizes = () => {
  const [size, setSize] = React.useState<DialogSize>('sm');
  const [open, setOpen] = React.useState(false);

  const ouvrir = (taille: DialogSize) => () => {
    setSize(taille);
    setOpen(true);
  };

  return (
    <Box flexDirection="row" gap="1W">
      <Button title="Petite" variant="secondary" onPress={ouvrir('sm')} />
      <Button title="Moyenne" variant="secondary" onPress={ouvrir('md')} />
      <Button title="Grande" variant="secondary" onPress={ouvrir('lg')} />
      <Dialog open={open} onClose={() => setOpen(false)} size={size} title={`Taille ${size}`}>
        <Typography>La largeur ne dépasse jamais 90 % de l’écran.</Typography>
      </Dialog>
    </Box>
  );
};

export const LongContent = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <Box flexDirection="row">
      <Button title="Ouvrir un contenu long" variant="secondary" onPress={() => setOpen(true)} />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Conditions générales"
        footer={<Button title="J’ai lu" variant="primary" onPress={() => setOpen(false)} />}
      >
        {Array.from({ length: 60 }, (_, i) => (
          <Typography key={i}>Article {i + 1}</Typography>
        ))}
      </Dialog>
    </Box>
  );
};

const roles = ['Administrateur', 'Commercial', 'Comptable', 'Lecteur'].map(label => ({ label, value: label }));

export const Form = () => {
  const [open, setOpen] = React.useState(false);
  const [nom, setNom] = React.useState('');
  const [role, setRole] = React.useState<string | null>(null);
  const fermer = () => setOpen(false);

  return (
    <Box flexDirection="row">
      <Button title="Inviter un membre" variant="secondary" onPress={() => setOpen(true)} />
      <Dialog
        open={open}
        onClose={fermer}
        title="Inviter un membre"
        footer={
          <>
            <Button title="Annuler" variant="secondary" onPress={fermer} />
            <Button title="Inviter" variant="primary" onPress={fermer} />
          </>
        }
      >
        <Box gap="2W">
          <FormControl label="Nom">
            <TextInput value={nom} onChangeText={setNom} />
          </FormControl>
          <FormControl label="Rôle">
            <Select sheetTitle="Rôle" options={roles} value={role} onChange={setRole} />
          </FormControl>
        </Box>
      </Dialog>
    </Box>
  );
};

/** Pendant la suppression, `dismissible={false}` empêche de fermer la modale. */
export const Confirmation = () => {
  const [open, setOpen] = React.useState(false);
  const [enCours, setEnCours] = React.useState(false);

  const supprimer = () => {
    setEnCours(true);
    setTimeout(() => {
      setEnCours(false);
      setOpen(false);
    }, 1500);
  };

  return (
    <Box flexDirection="row">
      <Button title="Supprimer le projet" variant="danger" onPress={() => setOpen(true)} />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        size="sm"
        title="Supprimer le projet ?"
        dismissible={!enCours}
        footer={
          <>
            <Button title="Annuler" variant="secondary" disabled={enCours} onPress={() => setOpen(false)} />
            <Button title="Supprimer" variant="danger" isLoading={enCours} disabled={enCours} onPress={supprimer} />
          </>
        }
      >
        <Typography>Cette action est définitive.</Typography>
      </Dialog>
    </Box>
  );
};

export const NotDismissible = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <Box flexDirection="row">
      <Button title="Ouvrir sans fermeture" variant="secondary" onPress={() => setOpen(true)} />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        dismissible={false}
        title="Choix obligatoire"
        footer={<Button title="Continuer" variant="primary" onPress={() => setOpen(false)} />}
      >
        <Typography>La croix, le voile et Échap ne ferment pas cette modale.</Typography>
      </Dialog>
    </Box>
  );
};

export * as Sources from './Dialog.stories.sources';
