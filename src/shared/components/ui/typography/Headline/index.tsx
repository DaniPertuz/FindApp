import { FC, useContext } from 'react';
import { Text } from 'react-native';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { TextProps } from '@/shared/types/text-props.interface';
import { styles } from './styles';

const Headline: FC<TextProps> = ({ children, customColor }) => {
  const { colors } = useContext(ThemeContext);
  return (
    <Text style={{ ...styles.headline, color: customColor ?? colors.brandMainText }}>{children}</Text>
  );
};

export default Headline;
