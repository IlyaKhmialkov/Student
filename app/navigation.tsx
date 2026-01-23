import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import useAppDispatch from '../src/hooks/useAppDispatch';
import useAppSelector from '../src/hooks/useAppSelector';
import {
  changeIsAuthorized,
  changeUserInfo,
} from '../src/store/slices/userSlice';

import serverAPI from '../src/services/serverAPI';
import { ICheckUserResponse } from '../src/types/serverAPITypes';

// import Login from './src/pages/Login/Login';
// import Registration from './src/pages/Registration/Registration';
// import MainRouter from './components/MainRouter/MainRouter';

import { COLORS } from '../src/constants/theme';
// import routes from './constants/routes';

const Stack = createNativeStackNavigator();

const HelloWorldScreen = () => {
  return (
    <View style={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>Hello World</Text>
      </View>
    </View>
  );
};

function navigation() {
  const dispatch = useAppDispatch();
  const isAuth = useAppSelector((state) => state.userReducer.isAuthorized);

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    function authCheckCallback(response: ICheckUserResponse) {
      dispatch(changeIsAuthorized(response.isAuthorized));
      dispatch(changeUserInfo(response.user));
      setIsReady(true);
    }

    serverAPI.checkUser(authCheckCallback);
  }, [dispatch]);

  if (!isReady) {
    return (
      <View style={[styles.main, styles.centered]}>
        <ActivityIndicator size="large" color={COLORS.secondary} />
      </View>
    );
  }

  return (
    <View style={styles.main}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuth ? (
          // === ЕСЛИ АВТОРИЗОВАН ===
          // Показываем только основной контент.
          // <Stack.Screen name="Main" component={MainRouter} />
          <></>
        ) : (
          // === ЕСЛИ НЕ АВТОРИЗОВАН ===
          // Показываем только экраны входа
          <>
            {/* <Stack.Screen name={routes.login} component={Login} />
              <Stack.Screen name={routes.registration} component={Registration} /> */}
            <Stack.Screen name={'test'} component={HelloWorldScreen} />
          </>
        )}
      </Stack.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Стили для плейсхолдера

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: COLORS.bgSecondary,
    width: '100%',
    maxWidth: 300,
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
    fontFamily: 'System',
  },
});

export default navigation;
