import { COLORS, FONTS, RADIUS, SPACING } from '@/src/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BurgerMenu from '../BurgerMenu/BurgerMenu';
import BurgerMenuButton from '../BurgerMenuButton/BurgerMenuButton';

const Header = () => {
  const [currentWindowWidth, setCurrentWindowWidth] = useState(
    Dimensions.get('window').width,
  );
  const [isBurgerMenuOpened, setIsBurgerMenuOpened] = useState(false);

  const burgerMenuAppearance = 768;

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setCurrentWindowWidth(window.width);
    });
    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    setIsBurgerMenuOpened(false);
  }, [currentWindowWidth]);

  const handleToggleBurgerMenu = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    event.stopPropagation();
    toggleBurgerMenu();
  };

  const toggleBurgerMenu = useCallback(() => {
    setIsBurgerMenuOpened((prev) => !prev);
  }, []);

  return (
    <LinearGradient
      colors={['#343333', '#484848', '#282828']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.header}
    >
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
        <View style={styles.wrapper}>
          <View style={styles.appName_wrapper}>
            <Text style={styles.appNameText}>movie-map</Text>
          </View>
          {currentWindowWidth < burgerMenuAppearance && (
            <BurgerMenuButton
              isBurgerMenuOpened={isBurgerMenuOpened}
              handleOpenBurgerMenu={handleToggleBurgerMenu}
            />
          )}
          <BurgerMenu
            toggleBurgerMenu={toggleBurgerMenu}
            isBurgerMenuOpened={isBurgerMenuOpened}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  header: {
    width: '100%',
  },
  safeArea: {
    width: '100%',
  },
  wrapper: {
    padding: SPACING.medium,
    minHeight: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 30,
  },
  appName_wrapper: {
    padding: SPACING.extraSmall,
    borderWidth: 1,
    borderColor: '#d1d1d1',
    borderRadius: RADIUS.small,
  },
  appNameText: {
    color: COLORS.light,
    fontWeight: 'bold',
    fontSize: FONTS.sizeCaptionMedium,
  },
  nav: {
    flexDirection: 'row',
  },
  list: {
    flexDirection: 'row',
    gap: 20,
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  link_text: {
    padding: SPACING.extraSmall,
    borderRadius: RADIUS.small,
    color: COLORS.light,
    fontSize: FONTS.sizeBase,
  },
  auth: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  account_btn: {
    padding: 5,
  },
  account_logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});

export default Header;
