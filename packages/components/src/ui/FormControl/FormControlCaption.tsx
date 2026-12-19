import { useAnimer } from '../../core/animation/animer';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { LucideIcon } from '../LucideIcon';
import { useStyles } from './FormControl.styles';

export type FormControlCaptionProps = {
  error?: string;
  success?: string;
};

export const FormControlCaption = (props: FormControlCaptionProps) => {
  const { error, success } = props;

  const styles = useStyles();
  const animer = useAnimer();

  const { icon, color } = error
    ? { icon: 'OctagonX' as const, color: styles.errorText.color }
    : { icon: 'CircleCheck' as const, color: styles.successText.color };

  return (
    // Monte avec son message : `alert` est lu des l'insertion, une zone `polite` seule ne l'est pas toujours.
    <Box
      tag="form-control-caption"
      style={styles.caption}
      role={error ? 'alert' : 'status'}
      accessibilityLiveRegion={error ? 'assertive' : 'polite'}
      // Apparait en fondu et descend de quelques pixels : le message se remarque sans sauter.
      opacity={{ default: 1, enter: 0 }}
      y={{ default: 0, enter: -4 }}
      {...animer('fast')}
    >
      {(error != null || success != null) && (
        <Box style={styles.captionIcon}>
          <LucideIcon name={icon} size="sm" color={color} />
        </Box>
      )}

      <Typography style={styles.captionText} color={color}>
        {error ?? success}
      </Typography>
    </Box>
  );
};
