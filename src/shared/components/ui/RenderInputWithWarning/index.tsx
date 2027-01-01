import React, { FC, useContext, useState } from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { Caption2 } from '../typography';
import { getIconUrl } from '@/shared/utils/get-icon-url';
import { DefaultInput, PasswordInput } from '../forms';
import WarningMessage from '../WarningMessage';

interface Props {
  label: string;
  value: string;
  placeholder: string;
  customMessage?: string;
  isEmail?: boolean;
  isPassword?: boolean;
  isFilled: boolean;
  onChange: (value: string) => void;
}

export const RenderInputWithWarning: FC<Props> = ({ label, value, placeholder, customMessage, isEmail = false, isPassword = false, isFilled, onChange }) => {
  const { colors, currentTheme } = useContext(ThemeContext);
  const [hideWarning, setHideWarning] = useState(false);

  const handleBlur = () => {
    if (value.length > 0) {
      setHideWarning(true);
    }
  };

  return (
    <View style={styles.inputsContainer}>
      <Caption2 customColor={colors.mainText}>{label}</Caption2>
      <View style={styles.inputWarningContainer}>
        {isPassword ? (
          <PasswordInput field={value} placeholder={placeholder} onBlur={handleBlur} onChange={onChange} fieldValue={'password'} />
        ) : (
          <DefaultInput
            field={value}
            fieldValue={isEmail ? 'email' : 'name'}
            placeholder={placeholder}
            iconElement={
              <Image
                source={{ uri: getIconUrl(isEmail ? 'envelope' : 'users', currentTheme, true) }}
                style={styles.inputIcon}
              />
            }
            keyboardType={isEmail ? 'email-address' : 'default'}
            onBlur={handleBlur}
            onChange={onChange}
          />
        )}
        {(!isFilled && !hideWarning) && <WarningMessage text={customMessage ?? `Ingresa tu ${label.toLowerCase()}`} />}
      </View>
    </View>
  );
};
