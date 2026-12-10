import React from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { useMouvementReduit } from '../../core/animation/useMouvementReduit';
import { Box, BoxProps } from '../../core/Box';
import { PROGRESS_BAR_GAP, PROGRESS_BAR_HEIGHT, PROGRESS_DURATION } from './ProgressBar.constants';
import { useStyles } from './ProgressBar.styles';

export type ProgressBarLoopProps = BoxProps & {
  noRadius?: boolean;
};

export const ProgressBarLoop = (props: ProgressBarLoopProps) => {
  const { noRadius, style, onLayout, ...boxProps } = props;

  const [progress] = React.useState(() => new Animated.Value(0));
  const reduit = useMouvementReduit();

  const styles = useStyles();
  const radiusStyle = noRadius ? styles.noRadius : undefined;

  const [width, setWidth] = React.useState(0);

  const loopProgressWidth = React.useMemo(() => Math.max(width - PROGRESS_BAR_GAP, 0), [width]);

  // Les deux barres gardent une largeur fixe et glissent : `transform` tourne sur le pilote
  // natif, là où animer `width`/`left` recalculait la mise en page à chaque image sur le fil JS.
  const fillTranslate = React.useMemo(
    () => progress.interpolate({ inputRange: [0, 1], outputRange: [-loopProgressWidth, 0] }),
    [loopProgressWidth, progress],
  );

  const remainingTranslate = React.useMemo(
    () => progress.interpolate({ inputRange: [0, 1], outputRange: [0, loopProgressWidth] }),
    [loopProgressWidth, progress],
  );

  React.useEffect(() => {
    // Mouvement réduit : les deux barres s'arrêtent à mi-course au lieu de défiler.
    if (reduit) {
      progress.setValue(0.5);
      return;
    }
    const anim = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: PROGRESS_DURATION,
        easing: Easing.linear,
        useNativeDriver: Platform.OS !== 'web',
      }),
    );

    progress.setValue(0);
    anim.start();

    return () => anim.stop();
  }, [progress, reduit]);

  const handleLayout = React.useCallback(
    (event: Parameters<NonNullable<BoxProps['onLayout']>>[0]) => {
      setWidth(event.nativeEvent.layout.width);
      onLayout?.(event);
    },
    [onLayout],
  );

  return (
    <Box style={[styles.progressTrack, { height: PROGRESS_BAR_HEIGHT }, style]} onLayout={handleLayout} {...boxProps}>
      <Animated.View
        style={[
          styles.progressedAbsolute,
          radiusStyle,
          { width: loopProgressWidth, transform: [{ translateX: fillTranslate }] },
        ]}
      />
      <Animated.View
        style={[
          styles.remainingAbsolute,
          radiusStyle,
          { width: loopProgressWidth, transform: [{ translateX: remainingTranslate }] },
        ]}
      />
    </Box>
  );
};
