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
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Loader from '../../../src/components/Loader/Loader';
import getRegistrationValidationSchema from '../../../src/constants/registrationValidationSchema';
import routes from '../../../src/constants/routes';
import useAppDispatch from '../../../src/hooks/useAppDispatch';
import serverAPI from '../../../src/services/serverAPI';
import {
  changeIsAuthorized,
  changeUserInfo,
} from '../../../src/store/slices/userSlice';
import { IAuthUserResponse } from '../../../src/types/serverAPITypes';

interface IFormFields {
  name: string;
  surname: string;
  email: string;
  password: string;
}

const Registration = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const validationSchema = getRegistrationValidationSchema();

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
    serverAPI.register(data, succesReg, errorReg);
    setIsLoading(true);
  };

  const succesReg = (value: IAuthUserResponse) => {
    setIsLoading(false);
    serverAPI.setToken(value.token);
    dispatch(changeIsAuthorized(true));
    dispatch(changeUserInfo(value.user));
    router.replace(routes.movies);
  };

  const errorReg = (message?: string) => {
    setIsLoading(false);
    const errorText = message || 'Error';
    setModal({ isShowed: true, text: errorText });

    setTimeout(() => {
      setModal({ isShowed: false, text: '' });
    }, 6000);
  };

  const renderInput = (
    name: keyof IFormFields,
    placeholder: string,
    secure = false,
    keyboardType: 'default' | 'email-address' = 'default',
  ) => (
    <View style={styles.formFieldWrapper}>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.formField}
            placeholder={placeholder}
            placeholderTextColor={COLORS.secondary}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value || ''}
            secureTextEntry={secure}
            keyboardType={keyboardType}
            autoCapitalize="none"
          />
        )}
      />
      <Text style={styles.formFieldError}>{errors[name]?.message}</Text>
    </View>
  );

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
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.registrationForm}>
              <Text style={styles.formHeader}>Registration</Text>
              <View style={styles.formFields}>
                {renderInput('name', 'Name')}
                {renderInput('surname', 'Surname')}
                {renderInput('email', 'Email', false, 'email-address')}
                {renderInput('password', 'Password', true)}
              </View>
              <View style={styles.submitWrapper}>
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleSubmit(onSubmit)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.submitButtonText}>Sign Up</Text>
                </TouchableOpacity>

                <View style={styles.footerLinks}>
                  <Text style={styles.footerText}>
                    Already have an account?
                  </Text>
                  <TouchableOpacity onPress={() => router.push(routes.login)}>
                    <Text style={styles.link}>Sign in</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {modal.isShowed && (
                <Text style={styles.modalError}>{modal.text}</Text>
              )}
            </View>
          </ScrollView>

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
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    alignItems: 'center',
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
    fontSize: FONTS.sizeSubheading,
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

export default Registration;
