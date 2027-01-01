import { FC, PropsWithChildren, useContext } from 'react';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { StyleSheet, View } from 'react-native';
import { deviceHeight, deviceWidth } from '@/shared/utils/dimensions';

const AuthFormContainer: FC<PropsWithChildren> = ({ children }) => {
  const { colors, currentTheme } = useContext(ThemeContext);
  const borders = {
    backgroundColor: colors.white,
    borderColor: currentTheme === 'light' ? undefined : colors.brandWhite,
    borderWidth: currentTheme === 'light' ? 0 : 1,
  };

  return (
    <View style={[styles.loginFormContainer, borders]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  loginFormContainer: {
    borderRadius: 16,
    height: deviceHeight * 0.9,
    marginVertical: 45,
    paddingHorizontal: 10,
    paddingVertical: 15,
    width: deviceWidth * 0.9,
  },
});

export default AuthFormContainer;
