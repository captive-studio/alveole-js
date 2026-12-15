import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Sheet as TamaguiSheet, SheetProps as TamaguiSheetProps } from 'tamagui';
import { useAnimer } from '../../core/animation/animer';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { ButtonIcon } from '../Button';
import { Divider } from '../Divider';
import { useStyles } from './BottomSheet.styles';
import { useEchapRetenu } from './useEchapRetenu';

type BottomSheetWithPoints = {
  points: TamaguiSheetProps['snapPoints'];
  fitContent?: false;
};

type BottomSheetWithoutPoints = {
  points?: undefined;
  fitContent: true;
};

export type BottomSheetProps = React.PropsWithChildren<
  {
    open: TamaguiSheetProps['open'];
    title: string;
    /** Précision sous le titre. */
    subtitle?: string;
    action?: React.ReactNode | undefined;
    /** Remonte le sheet avec le clavier. Réservé aux sheets portant un champ de saisie. */
    moveOnKeyboardChange?: boolean;
    /** Pied fixe sous le contenu, en général les boutons d'action. */
    footer?: React.ReactNode;
    /** `false` bloque la croix, le voile, Échap et le glissement vers le bas. */
    dismissible?: boolean;
    /** Interne à Dialog : interrogé à chaque Échap et à chaque clic sur le voile, qu'il peut refuser. */
    retenue?: { echap: () => boolean; clic: () => boolean };
    setOpen: (value: boolean) => void;
  } & (BottomSheetWithoutPoints | BottomSheetWithPoints)
>;

type EnteteProps = Pick<BottomSheetProps, 'title' | 'subtitle' | 'action' | 'dismissible'> & {
  idSousTitre: string;
  onClose: () => void;
};

const BottomSheetHeader = ({ title, subtitle, action, dismissible, idSousTitre, onClose }: EnteteProps) => {
  const styles = useStyles();
  return (
    <Box tag="sheet-header" style={styles.header}>
      <Box>
        <ButtonIcon
          icon="X"
          variant="tertiary"
          size="md"
          accessibilityLabel="Fermer"
          disabled={!dismissible}
          onPress={onClose}
        />
      </Box>

      <Box flex={1}>
        <Typography style={styles.title}>{title}</Typography>
        {subtitle && (
          <Typography id={idSousTitre} style={styles.subtitle}>
            {subtitle}
          </Typography>
        )}
      </Box>

      {action && (
        <Box mt={'auto'} mb={'auto'}>
          {action}
        </Box>
      )}
    </Box>
  );
};

type PiedProps = { children?: React.ReactNode; bottom: number };

const BottomSheetFooter = ({ children, bottom }: PiedProps) => {
  const styles = useStyles();
  if (!children) return null;
  return (
    <>
      <Divider />
      <Box tag="sheet-footer" style={[styles.footer, { marginBottom: bottom }]}>
        {children}
      </Box>
    </>
  );
};

type CorpsProps = Pick<BottomSheetProps, 'children' | 'fitContent' | 'footer'>;

const BottomSheetBody = ({ children, fitContent, footer }: CorpsProps) => {
  const styles = useStyles();
  const { bottom } = useSafeAreaInsets();
  const styleDuContenu = [styles.content, !fitContent && styles.contentFull, { paddingBottom: footer ? 0 : bottom }];
  return (
    <>
      <Box pl={'2W'} pr={'2W'}>
        <Divider />
      </Box>
      <Box tag="sheet-content" style={styleDuContenu}>
        {children}
      </Box>
      <BottomSheetFooter bottom={bottom}>{footer}</BottomSheetFooter>
    </>
  );
};

export const BottomSheet = (props: BottomSheetProps) => {
  const { children, open, title, subtitle, points, fitContent, action, footer, moveOnKeyboardChange, setOpen } = props;
  const { dismissible = true, retenue } = props;

  const idSousTitre = React.useId();
  const [position, setPosition] = React.useState(0);
  useEchapRetenu(open, () => !dismissible || !!retenue?.echap());

  const styles = useStyles();

  const snapPointsMode: TamaguiSheetProps['snapPointsMode'] = fitContent ? 'fit' : 'percent';

  return (
    <Box tag="sheet" style={styles.container}>
      {/* Tamagui v3 bloque le défilement de la page dès qu'un sheet modal est ouvert : la
          prop `forceRemoveScrollEnabled` de la v1 n'existe plus. */}
      <TamaguiSheet
        modal
        open={open}
        onOpenChange={setOpen}
        snapPoints={fitContent ? undefined : points}
        snapPointsMode={snapPointsMode}
        dismissOnSnapToBottom={dismissible}
        dismissOnOverlayPress={false}
        disableDrag={!dismissible}
        position={position}
        onPositionChange={setPosition}
        zIndex={100_000}
        {...useAnimer()('slow')}
        moveOnKeyboardChange={moveOnKeyboardChange}
      >
        <TamaguiSheet.Overlay
          style={styles.overlay}
          onPress={() => {
            if (dismissible && !retenue?.clic()) setOpen(false);
          }}
        />
        {/* Un panneau glissant est un dialogue : sans ce rôle, son ouverture n'est pas
            annoncée et son contenu compte comme hors de tout repère de page. */}
        <TamaguiSheet.Container
          role="dialog"
          aria-modal
          aria-label={title}
          aria-describedby={subtitle ? idSousTitre : undefined}
          style={styles.sheetContainer}
        >
          <TamaguiSheet.Background style={styles.sheetBackground} />
          <TamaguiSheet.Handle style={styles.handle} />

          <BottomSheetHeader
            title={title}
            subtitle={subtitle}
            action={action}
            dismissible={dismissible}
            idSousTitre={idSousTitre}
            onClose={() => setOpen(false)}
          />

          <BottomSheetBody fitContent={fitContent} footer={footer}>
            {children}
          </BottomSheetBody>
        </TamaguiSheet.Container>
      </TamaguiSheet>
    </Box>
  );
};
