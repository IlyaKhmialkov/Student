import { Redirect } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import routes from '../src/constants/routes';
import { COLORS } from '../src/constants/theme';
import useAppDispatch from '../src/hooks/useAppDispatch';
import useAppSelector from '../src/hooks/useAppSelector';
import serverAPI from '../src/services/serverAPI';
import {
  changeIsAuthorized,
  changeUserInfo,
} from '../src/store/slices/userSlice';
import { ICheckUserResponse } from '../src/types/serverAPITypes';

function Index() {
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

  if (isAuth || true) {
    // TODO remove || true when login and registration pages are ready
    return <Redirect href={routes.movies} />;
  }

  // return <Redirect href="/login" />;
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
});

export default Index;
