import { useTheme } from '@alveole/theme';
import { Checkbox as TamaguiCheckbox, View } from 'tamagui';
import { useAnimer } from '../../core/animation/animer';
import { LucideIcon } from '../LucideIcon';
import { useStyles } from './Checkbox.styles';
import { CheckboxSize, CheckboxVariant, resolveCheckboxSize } from './Checkbox.utils';

export type CheckboxIndicatorProps = {
  size?: CheckboxSize;
  /** @deprecated use `size` ('sm' | 'md') instead */
  variant?: CheckboxVariant;
  indeterminate?: boolean;
  disabled?: boolean;
};

export const CheckboxIndicator = (props: CheckboxIndicatorProps) => {
  const { size, variant, disabled, indeterminate } = props;

  const { color } = useTheme();
  const styles = useStyles();
  const animer = useAnimer();

  const resolvedSize = resolveCheckboxSize(size, variant);

  return (
    <TamaguiCheckbox.Indicator
      style={{
        ...styles.indicator,
        ...(resolvedSize === 'sm' ? styles.checkboxSm : {}),
        ...(disabled ? styles.indicatorDisabled : {}),
      }}
    >
      {/* La coche apparait en grandissant et en fondu a chaque montage de l'indicateur. */}
      <View margin="auto" opacity={{ default: 1, enter: 0 }} scale={{ default: 1, enter: 0.6 }} {...animer('fast')}>
        <LucideIcon
          size={resolvedSize === 'sm' ? 'xs' : 'sm'}
          name={indeterminate ? 'Minus' : 'Check'}
          color={disabled ? color.light.text['default-grey'] : '#FFFFFF'}
          style={{ margin: 'auto' }}
        />
      </View>
    </TamaguiCheckbox.Indicator>
  );
};
