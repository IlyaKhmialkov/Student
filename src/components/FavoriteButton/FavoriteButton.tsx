import React from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';

import images from '../../constants/images';
import { COLORS, SHADOWS } from '../../constants/theme';

interface IProps {
  isInFavorites: boolean;
  onClick: () => void;
}

const FavoriteButton = ({ isInFavorites, onClick }: IProps) => {
  return (
    <TouchableOpacity
      onPress={onClick}
      activeOpacity={0.7}
      style={[styles.favouriteBtn, isInFavorites && styles.inFavorites]}
    >
      <Image
        source={images.favoriteBookmark}
        style={styles.icon}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  favouriteBtn: {
    backgroundColor: COLORS.bgSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    width: 52,
    height: 52,
    borderRadius: 999,
    ...SHADOWS.primary,
  },
  inFavorites: {
    backgroundColor: COLORS.secondary,
  },
  icon: {
    width: 24,
    height: 24,
  },
});

export default FavoriteButton;
