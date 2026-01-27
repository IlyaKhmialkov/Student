import { COLORS, FONTS, RADIUS, SPACING } from '@/src/constants/theme';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Loader from '../../../src/components/Loader/Loader';
import getLoginValidationSchema from '../../../src/constants/loginValidationSchema';
import routes from '../../../src/constants/routes';
import useAppDispatch from '../../../src/hooks/useAppDispatch';
import serverAPI from '../../../src/services/serverAPI';
import {
  changeIsAuthorized,
  changeUserInfo,
} from '../../../src/store/slices/userSlice';
import { IAuthUserResponse } from '../../../src/types/serverAPITypes';

interface IFormFields {
  email: string;
  password: string;
}

const Login = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const validationSchema = getLoginValidationSchema();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormFields>({
    resolver: yupResolver(validationSchema),
    mode: 'onChange',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [modal, setModal] = useState({
    isShowed: false,
    text: '',
  });

  const onSubmit: SubmitHandler<IFormFields> = (data) => {
    serverAPI.login(data, succesLogin, errorLogin);
    setIsLoading(true);
  };

  const succesLogin = (value: IAuthUserResponse) => {
    setIsLoading(false);
    serverAPI.setToken(value.token);
    dispatch(changeIsAuthorized(true));
    dispatch(changeUserInfo(value.user));
    router.replace(routes.movies);
  };

  const errorLogin = (message?: string) => {
    setIsLoading(false);
    const errorText = message || 'Error';
    setModal({ isShowed: true, text: errorText });

    setTimeout(() => {
      setModal({ isShowed: false, text: '' });
    }, 6000);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Pressable
        style={{ flex: 1 }}
        onPress={Platform.OS === 'web' ? undefined : Keyboard.dismiss}
      >
        <View style={styles.innerContainer}>
          <View style={styles.registrationForm}>
            <Text style={styles.formHeader}>Log In</Text>

            <View style={styles.formFields}>
              <View style={styles.formFieldWrapper}>
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={styles.formField}
                      placeholder="Email"
                      placeholderTextColor={COLORS.secondary}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value || ''}
                      autoCapitalize="none"
                      keyboardType="email-address"
                    />
                  )}
                />
                <Text style={styles.formFieldError}>
                  {errors.email?.message}
                </Text>
              </View>

              <View style={styles.formFieldWrapper}>
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={styles.formField}
                      placeholder="Password"
                      placeholderTextColor={COLORS.secondary}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value || ''}
                      secureTextEntry
                    />
                  )}
                />
                <Text style={styles.formFieldError}>
                  {errors.password?.message}
                </Text>
              </View>
            </View>
            <View style={styles.submitWrapper}>
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubmit(onSubmit)}
                activeOpacity={0.8}
              >
                <Text style={styles.submitButtonText}>Sign In</Text>
              </TouchableOpacity>
              <View style={styles.footerLinks}>
                <Text style={styles.footerText}>Don't have an account? </Text>
                <TouchableOpacity
                  onPress={() => router.push(routes.registration)}
                >
                  <Text style={styles.link}>Sign up</Text>
                </TouchableOpacity>
              </View>
            </View>
            {modal.isShowed && (
              <Text style={styles.modalError}>{modal.text}</Text>
            )}
          </View>

          {isLoading && (
            <View style={styles.loaderContainer}>
              <Loader />
            </View>
          )}
        </View>
      </Pressable>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  registrationForm: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: COLORS.bgSecondary,
    padding: 30,
    borderRadius: RADIUS.medium,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  formHeader: {
    textAlign: 'center',
    marginBottom: 30,
    fontSize: FONTS.sizeHeading,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  formFields: {
    gap: 15,
  },
  formFieldWrapper: {
    width: '100%',
  },
  formField: {
    width: '100%',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderRadius: RADIUS.medium,
    padding: SPACING.medium,
    fontSize: FONTS.sizeBase,
    color: COLORS.primary,
  },
  formFieldError: {
    color: COLORS.errors,
    fontSize: 12,
    marginTop: 4,
    height: 18,
  },
  submitWrapper: {
    marginTop: 20,
    alignItems: 'center',
    gap: 15,
  },
  submitButton: {
    width: '100%',
    backgroundColor: COLORS.secondaryActive,
    padding: 15,
    borderRadius: RADIUS.medium,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: FONTS.sizeBase,
  },
  footerLinks: {
    flexDirection: 'row',
    marginTop: 10,
  },
  footerText: {
    color: COLORS.primary,
  },
  link: {
    textDecorationLine: 'underline',
    color: COLORS.secondaryActive,
    fontWeight: 'bold',
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  modalError: {
    marginTop: 20,
    color: COLORS.errors,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default Login;
