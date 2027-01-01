//import { View, Image, ScrollView } from 'react-native';
/*import {
  AuthFormContainer,
  AuthFooter,
  AuthHeader,
  AuthButton,
  ForgotPasswordButton,
  RenderInputWithWarning,
  RenderWarningMessage,
} from '../../../components/auth';*/
//import { useAuthData } from '../../../hooks/useAuthData';
//import { appStyles } from '../../../theme/app-styles';
//import { styles } from './styles';
import {
  MainView,
  StatusBarComponent,
  Background,
  KeyboardAvoidingViewComponent,
} from '@/shared/components/layout';
import { useContext } from 'react';
import { ScrollView, View } from 'react-native';
import { Controller } from 'react-hook-form';
import { AuthHeader, AuthFormContainer, AuthFooter, AuthButton, ForgotPasswordButton } from '@/features/auth/components';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { useAuthData } from '@/features/auth/hooks/';
import { RenderInputWithWarning } from '@/shared/components/ui/RenderInputWithWarning';
import { RenderWarningMessage } from '@/shared/components/ui/RenderWarningMessage';
import { CustomImage } from '@/shared/components/ui/typography';
import { getIconUrl } from '@/shared/utils/get-icon-url';
import { styles } from './styles';

const LoginScreen = () => {
  const { colors, currentTheme } = useContext(ThemeContext);
  const {
    control,
    errors,
    errorMessage,
    loading,
    goToRegister,
    goToResetPassword,
    onLogin,
  } = useAuthData();

  return (
    <MainView>
      <StatusBarComponent
        color={colors.brandMainText}
        theme={'light-content'}
      />
      <Background />
      <AuthFormContainer>
        <KeyboardAvoidingViewComponent>
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps={'handled'}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.container}>
              <CustomImage icon={getIconUrl('fa_complete_color', currentTheme, true)} style={styles.image} />
              <AuthHeader
                title={'Bienvenido'}
                subtitle={'Ingresa tus credenciales para continuar'}
              />
              <Controller
                control={control}
                name="email"
                rules={{
                  required: 'El correo es obligatorio',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Ingresa un correo válido',
                  },
                }}
                render={({ field: { onChange, value } }) => (
                  <RenderInputWithWarning
                    label="Correo corporativo"
                    value={value}
                    placeholder="Ingresa tu correo"
                    onChange={onChange}
                    isEmail
                    isFilled={!errors.email}
                  />
                )}
              />
              <Controller
                control={control}
                name="password"
                rules={{
                  required: 'La contraseña es obligatoria',
                }}
                render={({ field: { onChange, value } }) => (
                  <RenderInputWithWarning
                    label="Contraseña"
                    value={value}
                    placeholder="Ingresa tu contraseña"
                    onChange={onChange}
                    isPassword
                    isFilled={!errors.password}
                  />
                )}
              />
              {errorMessage && (
                <RenderWarningMessage errorMessage={errorMessage} />
              )}
              <ForgotPasswordButton onPress={goToResetPassword} />
              <AuthButton
                loading={loading}
                text={'Iniciar sesión'}
                onPress={onLogin}
              />
              <AuthFooter
                label={'¿No tienes una empresa registrada?'}
                link={'Crear cuenta'}
                onPress={goToRegister}
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingViewComponent>
      </AuthFormContainer>
    </MainView>
  );
};

export default LoginScreen;
