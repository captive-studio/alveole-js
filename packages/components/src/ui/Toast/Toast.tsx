import { Toast as TamaguiToast, type ToastItemRenderProps } from '@tamagui/toast';
import { Pressable } from 'react-native';
import { useMouvementReduit } from '../../core/animation/useMouvementReduit';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { hitSlopCarre } from '../Button/retourAuToucher';
import { Leading } from '../Leading';
import { LucideIcon, tailleDesIcones } from '../LucideIcon';
import { useStyles } from './Toast.styles';
import type { ToastAPIOptions } from './ToastContext';
import { ToastType } from './ToastType';

type ToastVariant = NonNullable<ToastAPIOptions['variant']>;

export type ToastViewProps = {
  title: string;
  message?: string;
  variant?: ToastVariant;
  leading?: Leading;
  onClose?: () => void;
};

export function ToastView({ title, message, variant = 'default', leading, onClose }: ToastViewProps) {
  const styles = useStyles();

  // Une erreur interrompt la lecture en cours, les autres variantes attendent qu'elle finisse.
  const urgent = variant === 'error';

  return (
    <Box
      style={styles.container}
      role={urgent ? 'alert' : 'status'}
      aria-live={urgent ? 'assertive' : 'polite'}
      accessibilityLiveRegion={urgent ? 'assertive' : 'polite'}
    >
      <ToastType variant={variant} leading={leading} />
      <Box style={styles.contenu}>
        <Box style={styles.titleContainer}>
          <Typography style={styles.title}>{title}</Typography>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fermer la notification"
            onPress={onClose}
            hitSlop={hitSlopCarre(tailleDesIcones.md)}
          >
            <LucideIcon name="X" size="md" />
          </Pressable>
        </Box>
        {message && (
          <Box>
            <Typography style={styles.message}>{message}</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export type ToastProps = ToastItemRenderProps;

const horsEcran = { opacity: 0, y: 10, scale: 0.98 };
const animationDuToast = { enter: horsEcran, exit: horsEcran };
// Mouvement réduit : un fondu seul, sans glissement ni zoom.
const fonduSeul = { enter: { opacity: 0 }, exit: { opacity: 0 } };

export function Toast({ toast, index }: ToastProps) {
  const styles = useStyles();
  const reduit = useMouvementReduit();

  return (
    <TamaguiToast.Item
      toast={toast}
      index={index}
      {...(reduit ? fonduSeul : animationDuToast)}
      style={styles.tamaguiToastContainer}
    >
      {toast.jsx}
    </TamaguiToast.Item>
  );
}
