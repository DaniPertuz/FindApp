import React, { FC, useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { Body, ButtonComponent } from '@/shared/components/ui/typography';

interface Props {
  loading: boolean;
  text: string;
  onPress?: () => void;
}

const AuthButton: FC<Props> = ({ loading, text, onPress }) => {
  const { colors } = useContext(ThemeContext);
  return (
    <View style={styles.loginButtonContainer}>
      <ButtonComponent disabled={loading} loading={loading} onPress={onPress}>
        <Body customColor={colors.brandWhite}>{text}</Body>
      </ButtonComponent>
    </View>
  );
};

const styles = StyleSheet.create({
  loginButtonContainer: {
    alignSelf: 'stretch',
    marginTop: 20,
  },
});

export default AuthButton;
