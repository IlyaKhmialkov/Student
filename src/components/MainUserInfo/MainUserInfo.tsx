import { yupResolver } from '@hookform/resolvers/yup';
import React, { useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import getUserValidationSchema from '../../constants/userValidationSchema';
import useAppDispatch from '../../hooks/useAppDispatch';
import useAppSelector from '../../hooks/useAppSelector';
import serverAPI from '../../services/serverAPI';
import { changeUserInfo } from '../../store/slices/userSlice';
import { IAuthUserResponse } from '../../types/serverAPITypes';
import Loader from '../Loader/Loader';
import ModalMessage from '../ModalMessage/ModalMessage';

interface IFormFields {
  name: string;
  surname: string;
  email: string;
}

const MainUserInfo = () => {
  const dispatch = useAppDispatch();
  const validationSchema = getUserValidationSchema();
  const userInfo = useAppSelector((state) => state.userReducer.userInfo);
  const [isDisabled, setIsDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [modal, setModal] = useState({
    isShowed: false,
    isSucces: false,
    text: '',
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IFormFields>({
    resolver: yupResolver(validationSchema),
    mode: 'onChange',
    defaultValues: {
      name: userInfo?.name || '',
      surname: userInfo?.surname || '',
      email: userInfo?.email || '',
    },
  });

  const onSubmit: SubmitHandler<IFormFields> = (data) => {
    serverAPI.updateUserInfo(userInfo!.id, data, succesCallback, errorCallback);
    setIsLoading(true);
  };

  const succesCallback = async (value: IAuthUserResponse) => {
    setIsLoading(false);
    dispatch(changeUserInfo(value.user));
    await serverAPI.setToken(value.token);
    setIsDisabled(true);
    setModal({ isShowed: true, isSucces: true, text: 'Success' });
    clearModal();
  };

  const errorCallback = (message?: string) => {
    setIsLoading(false);
    const msg = message || 'Error';
    setModal({ isShowed: true, isSucces: false, text: msg });
    clearModal();
  };

  const clearModal = () => {
    setTimeout(() => {
      setModal({ isShowed: false, isSucces: false, text: '' });
    }, 6000);
  };

  const cancelChanges = () => {
    reset({
      name: userInfo?.name || '',
      surname: userInfo?.surname || '',
      email: userInfo?.email || '',
    });
    toggleIsDisabled();
  };

  const toggleIsDisabled = () => {
    setIsDisabled((prev) => !prev);
  };

  const renderInput = (name: keyof IFormFields, placeholder: string) => (
    <View style={styles.formFieldWrapper}>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[styles.formField, isDisabled && styles.formFieldDisabled]}
            placeholder={placeholder}
            placeholderTextColor={COLORS.secondary}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            editable={!isDisabled}
            autoCapitalize="none"
          />
        )}
      />
      <Text style={styles.formFieldError}>{errors[name]?.message}</Text>
    </View>
  );

  return (
    <View style={styles.mainInfoForm}>
      <Text style={styles.formHeader}>Main Info</Text>

      <View style={styles.formFields}>
        {renderInput('name', 'Name')}
        {renderInput('surname', 'Surname')}
        {renderInput('email', 'Email')}
      </View>

      <View style={styles.btnsWrapper}>
        {isDisabled ? (
          <TouchableOpacity
            style={styles.button}
            onPress={toggleIsDisabled}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>Edit</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={[styles.button, styles.buttonDanger]}
              onPress={cancelChanges}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={handleSubmit(onSubmit)}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {modal.isShowed && (
        <ModalMessage
          style={styles.modal}
          text={modal.text}
          appearence={modal.isSucces ? 'success' : 'error'}
        />
      )}

      {isLoading && <Loader />}
    </View>
  );
};

const styles = StyleSheet.create({
  mainInfoForm: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 30,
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
    marginBottom: 40,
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
  formFieldDisabled: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    color: COLORS.secondary,
    borderColor: 'transparent',
  },
  formFieldError: {
    color: COLORS.errors,
    fontSize: 12,
    marginTop: 4,
    minHeight: 18,
  },
  btnsWrapper: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: RADIUS.medium,
    backgroundColor: COLORS.secondaryActive,
    minWidth: 100,
    alignItems: 'center',
  },
  buttonDanger: {
    backgroundColor: COLORS.errors,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: FONTS.sizeBase,
  },

  modal: {
    marginTop: 20,
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: RADIUS.medium,
  },
});

export default MainUserInfo;
