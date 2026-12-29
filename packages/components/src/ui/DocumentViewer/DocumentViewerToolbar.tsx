import React from 'react';
import { View } from 'react-native';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { ActionMenu } from '../ActionMenu';
import { ButtonIcon } from '../Button';
import type { LucideIconProps } from '../LucideIcon';
import { useStyles } from './DocumentViewer.styles';
import { DocumentViewerProps } from './DocumentViewer.types';
import { ToolbarButton } from './DocumentViewerToolbarButton';

export type DocumentViewerToolbarState = {
  fileType: DocumentViewerProps['type'];
  rotation: 0 | 90 | 180 | 270;
  page?: number;
  totalPages?: number;
};

export type DocumentViewerToolbarProps = {
  title: string;
  state: DocumentViewerToolbarState;
  withChildren: boolean;
  onRotateLeft: () => void;
  onRotateRight: () => void;
  onPreviousPage?: () => void;
  onNextPage?: () => void;
  /** Absent quand le plein ecran n'est pas disponible : le bouton n'est alors pas affiche. */
  pleinEcran?: boolean;
  onTogglePleinEcran?: () => void;
};

export const DocumentViewerToolbar = (props: DocumentViewerToolbarProps) => {
  const { title, withChildren, pleinEcran } = props;
  const styles = useStyles();
  const [width, setWidth] = React.useState(Number.POSITIVE_INFINITY);
  const minActionsWidth = pleinEcran === undefined ? 275 : 320;
  const compact = width < minActionsWidth;

  return (
    <View
      onLayout={event => {
        setWidth(event.nativeEvent.layout.width);
      }}
    >
      <Box
        tag="document-viewer-toolbar"
        style={{
          ...styles.toolbar,
          ...(withChildren ? { borderTopRightRadius: 0 } : {}),
        }}
      >
        <Box flex={1} minW={0} style={{ justifyContent: 'center' }}>
          <Typography numberOfLines={1} style={styles.toolbarTitle}>
            {title}
          </Typography>
        </Box>

        {compact ? <MenuDuDocument {...props} /> : <BoutonsDuDocument {...props} />}
      </Box>
    </View>
  );
};

const MenuDuDocument = (props: DocumentViewerToolbarProps) => {
  const { state, onRotateLeft, onRotateRight, onPreviousPage, onNextPage, pleinEcran, onTogglePleinEcran } = props;
  const [open, setOpen] = React.useState(false);
  const isPdf = state.fileType === 'pdf';
  const isFirstPage = state.page === 1;
  const isLastPage = state.page === state.totalPages;
  const hasPagination = isPdf && typeof state.page === 'number' && typeof state.totalPages === 'number';

  const actions: { title: string; icon: LucideIconProps['name']; onPress?: () => void }[] = [
    { title: 'Pivoter vers la gauche', icon: 'RotateCcwSquare', onPress: onRotateLeft },
    { title: 'Pivoter vers la droite', icon: 'RotateCwSquare', onPress: onRotateRight },
  ];
  if (hasPagination && !isFirstPage) {
    actions.push({ title: 'Page précédente', icon: 'SquareChevronLeft', onPress: onPreviousPage });
  }
  if (hasPagination && !isLastPage) {
    actions.push({ title: 'Page suivante', icon: 'SquareChevronRight', onPress: onNextPage });
  }
  if (pleinEcran !== undefined) {
    actions.push({
      title: pleinEcran ? 'Quitter le plein écran' : 'Afficher en plein écran',
      icon: pleinEcran ? 'Minimize' : 'Maximize',
      onPress: onTogglePleinEcran,
    });
  }

  return (
    <ActionMenu
      open={open}
      setOpen={setOpen}
      placement="bottom-end"
      scrollable={false}
      renderTrigger={() => (
        <ButtonIcon icon="MoreHorizontal" variant="tertiary" accessibilityLabel="Actions du document" />
      )}
    >
      {actions.map(action => (
        <ActionMenu.Item
          key={action.title}
          title={action.title}
          leading={action.icon}
          onPress={() => {
            setOpen(false);
            action.onPress?.();
          }}
        />
      ))}
    </ActionMenu>
  );
};

const BoutonsDuDocument = (props: DocumentViewerToolbarProps) => {
  const { state, onRotateLeft, onRotateRight, onPreviousPage, onNextPage, pleinEcran, onTogglePleinEcran } = props;
  const styles = useStyles();
  const isPdf = state.fileType === 'pdf';
  const isFirstPage = state.page === 1;
  const isLastPage = state.page === state.totalPages;
  const hasPagination = isPdf && typeof state.page === 'number' && typeof state.totalPages === 'number';

  return (
    <Box tag="document-viewer-toolbar-actions" style={styles.toolbarAction}>
      <Box display="flex" flexDirection="row" gap="1,5V">
        <ToolbarButton onPress={onRotateLeft} icon="RotateCcwSquare" accessibilityLabel="Pivoter vers la gauche" />
        <ToolbarButton onPress={onRotateRight} icon="RotateCwSquare" accessibilityLabel="Pivoter vers la droite" />
      </Box>

      <Box style={styles.toolbarDivider} />

      <Box display="flex" flexDirection="row" gap="1,5V">
        <ToolbarButton
          onPress={onPreviousPage}
          disabled={isFirstPage || !hasPagination}
          icon="SquareChevronLeft"
          accessibilityLabel="Page precedente"
        />

        <Box mt={'auto'} mb={'auto'}>
          <Typography style={styles.toolbarState}>
            {hasPagination ? state.page : 1} / {hasPagination ? state.totalPages : 1}
          </Typography>
        </Box>

        <ToolbarButton
          onPress={onNextPage}
          disabled={isLastPage || !hasPagination}
          icon="SquareChevronRight"
          accessibilityLabel="Page suivante"
        />
      </Box>

      {pleinEcran !== undefined && <BoutonPleinEcran pleinEcran={pleinEcran} onPress={onTogglePleinEcran} />}
    </Box>
  );
};

const BoutonPleinEcran = ({ pleinEcran, onPress }: { pleinEcran: boolean; onPress?: () => void }) => {
  const styles = useStyles();

  return (
    <>
      <Box style={styles.toolbarDivider} />
      <ToolbarButton
        onPress={onPress}
        icon={pleinEcran ? 'Minimize' : 'Maximize'}
        accessibilityLabel={pleinEcran ? 'Quitter le plein ecran' : 'Afficher en plein ecran'}
      />
    </>
  );
};
