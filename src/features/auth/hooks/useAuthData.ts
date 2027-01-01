import { useState } from 'react';
import { Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useForm } from 'react-hook-form';
import { RootStackParams } from '@/app/navigation/MainNavigator';

interface AuthFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const useAuthData = () => {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const {
    control,
    handleSubmit,
    reset,
    resetField,
    formState: { errors },
  } = useForm<AuthFormValues>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onTouched',
  });

  //const login = useAuthStore(state => state.login);
  //const register = useAuthStore(state => state.register);
  //const updateUserPassword = useAuthStore(
    //state => state.updateUserPassword,
  //);

  const navigation = useNavigation<StackNavigationProp<RootStackParams>>();

  const goBack = () => navigation.goBack();

  const goToLogin = () => navigation.push('LoginScreen');

  const goToRegister = () => navigation.push('RegisterScreen');

  const goToResetPassword = () =>
    navigation.navigate('NewPasswordScreen');

  const onLogin = handleSubmit(async ({ email, password }) => {
    Keyboard.dismiss();
    setErrorMessage('');
    setLoading(true);

    try {
      /*const resp = await login(email.trim(), password);

      if (!resp || resp.error) {
        setErrorMessage(
          resp?.error || 'No se pudo iniciar sesión',
        );
        return;
      }

      reset();*/
      navigation.replace('BottomTabNavigator');
    } catch {
      setErrorMessage('Error de conexión. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  });

  const onRegister = handleSubmit(async ({ name, email, password }) => {
    Keyboard.dismiss();
    setErrorMessage('');
    setLoading(true);

    try {
      /*const resp = await register(
        name.trim(),
        email.trim(),
        password,
        roles.CLIENT,
      );

      if (!resp || resp.error) {
        setErrorMessage(
          resp?.error || 'No se pudo crear la cuenta',
        );
        return;
      }

      reset();*/
      navigation.replace('BottomTabNavigator');
    } catch {
      setErrorMessage('Error de conexión. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  });

  const onResetPassword = handleSubmit(
    async ({ email, password, confirmPassword }) => {
      Keyboard.dismiss();
      setErrorMessage('');

      if (password !== confirmPassword) {
        setErrorMessage('Las contraseñas no coinciden');
        return;
      }

      setLoading(true);

      try {
        /*const user = await updateUserPassword(email.trim(), password);

        if (!user) {
          setErrorMessage('No se pudo restablecer la contraseña');
          return;
        }

        reset();*/
        navigation.goBack();
      } catch {
        setErrorMessage('Error de conexión. Intenta de nuevo.');
      } finally {
        setLoading(false);
      }
    },
  );

  return {
    control,
    errors,
    errorMessage,
    loading,
    goBack,
    goToLogin,
    goToRegister,
    goToResetPassword,
    onLogin,
    onRegister,
    onResetPassword,
    resetField,
    setErrorMessage,
  };
};
