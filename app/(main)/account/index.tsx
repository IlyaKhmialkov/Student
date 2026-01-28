import { Redirect } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Loader from '../../../src/components/Loader/Loader';
import MainUserInfo from '../../../src/components/MainUserInfo/MainUserInfo';
import UserPassword from '../../../src/components/UserPassword/UserPassword';
import routes from '../../../src/constants/routes';
import { COLORS, FONTS } from '../../../src/constants/theme';
import useAppSelector from '../../../src/hooks/useAppSelector';

const Account = () => {
  const isAuth = useAppSelector((state) => state.userReducer.isAuthorized);

  if (isAuth === undefined) {
    return <Loader />;
  }

  if (isAuth === false) {
    return <Redirect href={routes.login} />;
  }

  return (
    <View style={styles.page}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.header}>Account</Text>

        <View style={styles.wrapper}>
          <MainUserInfo />
          <UserPassword />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  wrapper: {
    width: '100%',
    maxWidth: 1300,
    paddingHorizontal: 20,
    alignSelf: 'center',
  },
  header: {
    marginTop: 40,
    marginBottom: 20,
    fontSize: FONTS.sizeSubheading,
    textAlign: 'center',
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});

export default Account;
