import { View } from 'tamagui';
import { useAnimer } from '../../core/animation/animer';
import { Typography } from '../../core/Typography';
import { useStyles } from './Counter.styles';

export type CounterProps = {
  variant: 'default' | 'primary' | 'warning';
  count: number;
};

export const Counter = (props: CounterProps) => {
  const { variant, count } = props;
  const styles = useStyles();
  const animer = useAnimer();

  // La cle remonte la vue a chaque valeur : le nouveau chiffre entre en fondu par le bas.
  return (
    <View key={count} opacity={{ default: 1, enter: 0 }} y={{ default: 0, enter: 4 }} {...animer('fast')}>
      <Typography
        tag="counter"
        style={{
          ...styles.counter,
          ...(variant === 'primary' ? styles.counterPrimary : {}),
          ...(variant === 'warning' ? styles.counterWarning : {}),
        }}
      >
        {count}
      </Typography>
    </View>
  );
};
