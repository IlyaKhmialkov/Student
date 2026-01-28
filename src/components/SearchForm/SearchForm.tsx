import { yupResolver } from '@hookform/resolvers/yup';
import { memo, useEffect, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { debounceInterval } from '../../constants/defaultSearchValues';
import images from '../../constants/images';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import useDebounce from '../../hooks/useDebounce';
import getValidationSchema from './validationSchema';

interface IFormFields {
  query?: string;
}

interface IProps {
  handleChangeQuery: (query: string) => void;
  currentSearchValue: string;
}

const SearchForm = ({ handleChangeQuery, currentSearchValue }: IProps) => {
  const validationSchema = getValidationSchema();

  const [lastQuery, setLastQuery] = useState<string>('');

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onChange',
    defaultValues: {
      query: currentSearchValue,
    },
  });

  const queryValue = watch('query') || '';

  const debouncedQuery = useDebounce(queryValue, debounceInterval);

  useEffect(() => {
    if (isValid && debouncedQuery !== lastQuery) {
      handleChangeQuery(debouncedQuery);
      setLastQuery(debouncedQuery);
    }
  }, [debouncedQuery, handleChangeQuery, isValid, lastQuery]);

  const onSubmit: SubmitHandler<IFormFields> = (data: IFormFields) => {
    handleChangeQuery(data.query!);
    setLastQuery(data.query!);
  };

  return (
    <View style={styles.searchForm}>
      <View style={styles.formField}>
        <Controller
          control={control}
          name="query"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.queryField}
              placeholder="Search..."
              placeholderTextColor={COLORS.secondary}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              returnKeyType="search"
              onSubmitEditing={handleSubmit(onSubmit)}
              autoCapitalize="none"
            />
          )}
        />
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSubmit(onSubmit)}
          activeOpacity={0.7}
        >
          <Image
            source={images.searchIcon}
            style={styles.searchIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      {errors.query?.message && (
        <Text style={styles.errorMessage}>{errors.query.message}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  searchForm: {
    alignSelf: 'center',
    marginTop: 16,
    width: '100%',
    maxWidth: 762,
    padding: SPACING.medium,
    borderRadius: RADIUS.medium,
    backgroundColor: COLORS.bgSecondary,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formField: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'white',
    borderRadius: RADIUS.small,
    paddingHorizontal: 10,
  },
  queryField: {
    flex: 1,
    height: 45,
    fontSize: FONTS.sizeBase,
    color: COLORS.primary,
    backgroundColor: 'transparent',
  },
  submitBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  searchIcon: {
    width: 24,
    height: 24,
    tintColor: COLORS.primary,
  },
  errorMessage: {
    marginTop: 5,
    color: COLORS.errors,
    textAlign: 'center',
    fontSize: 12,
  },
});

export default memo(SearchForm);
