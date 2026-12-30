import { FC, useContext } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { getIconUrl } from '@/shared/utils/get-icon-url';

interface Props {
  onPress?: () => void;
}

const BackButton: FC<Props> = ({ onPress }) => {
  const { currentTheme } = useContext(ThemeContext);
  return (
    <Pressable onPress={onPress}>
      <FastImage
        style={styles.iconSize}
        source={{
          uri: getIconUrl('back', currentTheme, true),
          priority: 'normal',
          cache: 'immutable',
        }}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  iconSize: { height: 25, width: 25 },
});

export default BackButton;
