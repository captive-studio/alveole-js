import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { ButtonIcon } from '../Button';
import { useStyles } from './DocumentViewer.styles';
import { useZoomMolette, ZOOM_MAX, ZOOM_MIN } from './useZoomMolette';

type Zoom = Pick<
  ReturnType<typeof useZoomMolette>,
  'echelle' | 'afficherRaccourci' | 'ajusterZoom' | 'reinitialiserZoom'
>;

export const DocumentViewerZoom = ({ zoom }: { zoom: Zoom }) => {
  const styles = useStyles();
  const touche = typeof navigator !== 'undefined' && /Mac/.test(navigator.platform) ? '⌘' : 'Ctrl';

  return (
    <>
      {zoom.afficherRaccourci && (
        <Box pointerEvents="none" style={styles.zoomHint}>
          <Typography style={styles.zoomHintText}>Utilisez {touche} + molette pour zoomer</Typography>
        </Box>
      )}
      <Box style={styles.zoomControls}>
        <ButtonIcon
          icon="Minus"
          size="sm"
          variant="tertiary"
          accessibilityLabel="Zoom arrière"
          onPress={() => zoom.ajusterZoom(1)}
          disabled={zoom.echelle <= ZOOM_MIN}
        />
        <ButtonIcon
          icon="Scan"
          size="sm"
          variant="tertiary"
          accessibilityLabel="Revenir à la taille normale"
          onPress={zoom.reinitialiserZoom}
          disabled={zoom.echelle <= ZOOM_MIN}
        />
        <ButtonIcon
          icon="Plus"
          size="sm"
          variant="tertiary"
          accessibilityLabel="Zoom avant"
          onPress={() => zoom.ajusterZoom(-1)}
          disabled={zoom.echelle >= ZOOM_MAX}
        />
      </Box>
    </>
  );
};
