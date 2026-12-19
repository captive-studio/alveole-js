import { useAnimer } from '../../core/animation/animer';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { FileDropZoneProps } from './FileDropZone';
import { useStyles } from './FileDropZone.styles';
import { useDepotFichier } from './useDepotFichier';

export type { FileDropZoneProps } from './FileDropZone';

export const FileDropZone = (props: FileDropZoneProps) => {
  const { children, message = 'Déposez vos fichiers ici' } = props;
  const styles = useStyles();
  const depot = useDepotFichier(props);
  const animer = useAnimer();

  return (
    <div
      data-testid="file-drop-zone"
      style={styles.conteneur}
      onDragEnter={depot.onDragEnter}
      onDragOver={depot.onDragOver}
      onDragLeave={depot.onDragLeave}
      onDrop={depot.onDrop}
    >
      {children}
      {depot.actif && (
        // La surcouche porte la bordure et le fond du survol : elle arrive en fondu.
        <Box
          tag="file-drop-zone-overlay"
          style={styles.surcouche}
          opacity={{ default: 1, enter: 0 }}
          {...animer('fast')}
        >
          <Box tag="file-drop-zone-message" style={styles.pastille}>
            <Typography style={styles.message}>{message}</Typography>
          </Box>
        </Box>
      )}
    </div>
  );
};
