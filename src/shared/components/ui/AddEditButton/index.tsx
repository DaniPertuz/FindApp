import { FC, useContext } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { getIconUrl } from '@/shared/utils/get-icon-url';

interface Props {
  edit?: boolean;
  onPress?: () => void;
}

const AddEditButton: FC<Props> = ({ edit, onPress }) => {
  const { currentTheme } = useContext(ThemeContext);
  return (
    <Pressable onPress={onPress}>
      <FastImage
        source={{
          uri: getIconUrl(edit ? 'edit' : 'camera-plus', currentTheme, true),
          priority: 'normal',
          cache: 'immutable',
        }}
        style={styles.iconSize}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  iconSize: { height: 30, padding: 10, width: 30 },
});

export default AddEditButton;
