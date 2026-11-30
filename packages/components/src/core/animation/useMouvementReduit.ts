import React from 'react';
import { AccessibilityInfo } from 'react-native';

/** `true` quand le système demande de réduire les animations (react-native-web lit `prefers-reduced-motion`). */
export const useMouvementReduit = () => {
  const [reduit, setReduit] = React.useState(false);

  React.useEffect(() => {
    let actif = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(valeur => actif && setReduit(valeur))
      .catch(() => {});
    const abonnement = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduit);
    return () => {
      actif = false;
      abonnement.remove();
    };
  }, []);

  return reduit;
};
