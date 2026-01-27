import { Redirect } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import routes from '../src/constants/routes';
import { COLORS, FONTS } from '../src/constants/theme';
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
  const [animationFinished, setAnimationFinished] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    function authCheckCallback(response: ICheckUserResponse) {
      dispatch(changeIsAuthorized(response.isAuthorized));
      dispatch(changeUserInfo(response.user));
      setIsReady(true);
    }

    serverAPI.checkUser(authCheckCallback);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setAnimationFinished(true);
    });
  }, [dispatch]);

  if (!isReady || !animationFinished) {
    return (
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Text style={styles.logoText}>Movie-Map</Text>
        </Animated.View>
      </View>
    );
  }

  if (isAuth || true) {
    // TODO remove || true when login and registration pages are ready
    return <Redirect href={routes.welcome} />;
  }

  // return <Redirect href="/login" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    padding: 20,
    backgroundColor: COLORS.bgSecondary,
    borderRadius: 20,
    elevation: 10,
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: COLORS.primary,
    fontFamily: FONTS.bold,
  },
});

export default Index;
