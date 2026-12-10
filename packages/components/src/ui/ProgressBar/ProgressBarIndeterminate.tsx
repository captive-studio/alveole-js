import React from 'react';
import { Animated, Easing } from 'react-native';
import { useMouvementReduit } from '../../core/animation/useMouvementReduit';
import { Box, BoxProps } from '../../core/Box';
import { PROGRESS_BAR_HEIGHT, PROGRESS_DURATION } from './ProgressBar.constants';
import { useStyles } from './ProgressBar.styles';

export type ProgressBarIndeterminateProps = BoxProps & {
  noRadius?: boolean;
};

export const ProgressBarIndeterminate = (props: ProgressBarIndeterminateProps) => {
  const { noRadius, style, ...boxProps } = props;

  const [progress] = React.useState(() => new Animated.Value(0));
  const reduit = useMouvementReduit();

  const styles = useStyles();
  const radiusStyle = noRadius ? styles.noRadius : undefined;

  const translateRange = React.useMemo(
    () =>
      progress.interpolate({
        inputRange: [0, 1],
        outputRange: ['-50%', '150%'],
      }),
    [progress],
  );

  const scaleRange = React.useMemo(
    () =>
      progress.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.2, 1, 0.2],
      }),
    [progress],
  );

  React.useEffect(() => {
    // Mouvement réduit : la barre s'arrête au milieu, pleine largeur, et dit encore « en cours ».
    if (reduit) {
      progress.setValue(0.5);
      return;
    }
    let anim: Animated.CompositeAnimation | null = null;

    const run = () => {
      progress.setValue(0);
      anim = Animated.timing(progress, {
        toValue: 1,
        duration: PROGRESS_DURATION,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      });
      anim.start(({ finished }) => {
        if (finished) run();
      });
    };

    run();

    return () => anim?.stop();
  }, [progress, reduit]);

  return (
    <Box
      style={[styles.progress, radiusStyle, { height: PROGRESS_BAR_HEIGHT, marginTop: -PROGRESS_BAR_HEIGHT }, style]}
      {...boxProps}
    >
      <Animated.View
        style={[
          {
            transform: [{ translateX: translateRange }, { scaleX: scaleRange }],
          },
          styles.bar,
          radiusStyle,
        ]}
      />
    </Box>
  );
};
