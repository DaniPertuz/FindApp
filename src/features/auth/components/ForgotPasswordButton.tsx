import { FC, useContext } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { Caption2 } from '@/shared/components/ui/typography';

const ForgotPasswordButton: FC<{ onPress: () => void }> = ({ onPress }) => {
  const { colors } = useContext(ThemeContext);
  return (
    <View style={styles.forgotPasswordContainer}>
      <Pressable onPress={onPress}>
        <Caption2 customColor={colors.darkBlue}>
          ¿Olvidaste tu contraseña?
        </Caption2>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
  },
});

export default ForgotPasswordButton;
