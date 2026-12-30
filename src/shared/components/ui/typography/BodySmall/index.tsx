import { FC, useContext } from 'react';
import { Text } from 'react-native';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { TextProps } from '@/shared/types/text-props.interface';
import { styles } from './styles';

const BodySmall: FC<TextProps> = ({ children, customColor }) => {
  const { colors } = useContext(ThemeContext);
  return (
    <Text style={{ ...styles.bodySmall, color: customColor ?? colors.brandMainText }}>{children}</Text>
  );
};

export default BodySmall;
