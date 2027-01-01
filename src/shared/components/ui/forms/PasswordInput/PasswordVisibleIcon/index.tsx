import React, { FC, useContext } from 'react';
import { Image } from 'react-native';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { getIconUrl } from '@/shared/utils/get-icon-url';
import { useStyles } from '../../styles';

interface Props {
  visible: boolean;
}

const PasswordVisibleIcon: FC<Props> = ({ visible }) => {
  const { currentTheme } = useContext(ThemeContext);
  const { inputIcon } = useStyles();
  return (
    <Image
      style={inputIcon}
      source={{ uri: getIconUrl(visible ? 'eye' : 'eyeclosed', currentTheme, true) }}
    />
  );
};

export default PasswordVisibleIcon;
