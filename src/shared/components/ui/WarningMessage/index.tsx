import React, { FC, useContext } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Caption2 } from '../typography';
import { getIconUrl } from '@/shared/utils/get-icon-url';
import { ThemeContext } from '@/app/providers/ThemeContext';

interface Props {
  text: string;
}

const WarningMessage: FC<Props> = ({ text }) => {
  const { colors, currentTheme } = useContext(ThemeContext);

  return (
    <View style={styles.warningContainer}>
      <Image
        source={{ uri: getIconUrl('warning', currentTheme, false) }}
        style={styles.inputIcon}
      />
      <Caption2 customColor={colors.error}>{text}</Caption2>
    </View>
  );
};

const styles = StyleSheet.create({
  inputIcon: {
    height: 20,
    width: 20,
  },
  warningContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },
});

export default WarningMessage;
