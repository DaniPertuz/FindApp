import { FC, useContext } from 'react';
import { Text } from 'react-native';
import { TextProps } from '@/shared/types/text-props.interface';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { styles } from './styles';

const H2: FC<TextProps> = ({ children, customColor }) => {
  const { colors } = useContext(ThemeContext);
  return (
    <Text style={{ ...styles.h2, color: customColor ?? colors.brandMainText }}>{children}</Text>
  );
};

export default H2;
