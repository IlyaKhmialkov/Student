import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../constants/theme';

interface IProps {
  isBurgerMenuOpened: boolean;
  handleOpenBurgerMenu: () => void;
}

const BurgerMenuButton = ({
  isBurgerMenuOpened,
  handleOpenBurgerMenu,
}: IProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[styles.burger_btn]}
      onPress={handleOpenBurgerMenu}
    >
      <View
        style={[
          styles.burger_line,
          isBurgerMenuOpened && styles.burger_line_active_first,
        ]}
      ></View>
      <View
        style={[
          styles.burger_line,
          isBurgerMenuOpened && styles.burger_line_active_last,
        ]}
      ></View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  burger_btn: {
    width: 44,
    height: 44,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.bgPrimary,
    borderRadius: 22,
    gap: 6,
  },
  burger_line: {
    width: 20,
    height: 2,
    backgroundColor: COLORS.bgPrimary,
    borderRadius: 1,
  },
  burger_line_active_first: {
    transform: [{ translateY: 4 }, { rotate: '-45deg' }],
  },
  burger_line_active_last: {
    transform: [{ translateY: -4 }, { rotate: '45deg' }],
  },
});

export default BurgerMenuButton;
