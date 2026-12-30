import { FC, PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';

const KeyboardAvoidingViewComponent: FC<PropsWithChildren> = ({ children }) => {
  return (
    <KeyboardAvoidingView style={styles.keyboardContainer} behavior={(Platform.OS === 'ios') ? 'padding' : 'height'}>
      {children}
    </KeyboardAvoidingView>
  );
};

export default KeyboardAvoidingViewComponent;

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
});
