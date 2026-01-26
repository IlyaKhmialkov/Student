import React, { useState } from 'react';

import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import images from '../../constants/images';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import FavoriteButton from '../FavoriteButton/FavoriteButton';

export enum Appearance {
  vertical,
  horizontal,
}

interface IProps {
  id: number;
  title: string;
  subtitle?: string;
  caption?: string;
  image?: string;
  isActive: boolean;
  onPress: () => void;
  appearance?: Appearance;
  handleBtnClickCallback?: (id: number) => void;
}

const Item = ({
  id,
  title,
  subtitle,
  caption,
  image,
  isActive,
  onPress,
  handleBtnClickCallback,
  appearance = Appearance.vertical,
}: IProps) => {
  const [isImageError, setIsImageError] = useState(false);

  const handleFavBtnClick = () => {
    handleBtnClickCallback?.(id);
  };

  const isVertical = appearance === Appearance.vertical;

  const imageSource: ImageSourcePropType =
    image && !isImageError ? { uri: image } : images.imgPlaceholder;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.container,
        isVertical ? styles.containerVertical : styles.containerHorizontal,
      ]}
    >
      <View
        style={[
          isVertical ? styles.imgWrapperVertical : styles.imgWrapperHorizontal,
        ]}
      >
        <Image
          source={imageSource}
          style={styles.itemImg}
          resizeMode="cover"
          onError={() => setIsImageError(true)}
        />
      </View>
      <View style={[isVertical ? styles.infoVertical : styles.infoHorizontal]}>
        <View style={styles.details}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {title}
          </Text>
          {subtitle && (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
          {caption && (
            <Text style={styles.subtitle} numberOfLines={1}>
              {caption}
            </Text>
          )}
        </View>
        <View style={styles.favoriteBtnWrapper}>
          <FavoriteButton
            isInFavorites={isActive}
            onClick={handleFavBtnClick}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bgSecondary,
    overflow: 'hidden',
    ...SHADOWS.primary,
  },
  containerVertical: {
    flexDirection: 'column',
    width: '100%',
    marginBottom: SPACING.medium,
    borderRadius: RADIUS.small,
  },
  imgWrapperVertical: {
    width: '100%',
    height: 250,
  },
  infoVertical: {
    padding: SPACING.medium,
    borderTopWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },

  containerHorizontal: {
    flexDirection: 'row',
    width: '100%',
    height: 120,
    marginBottom: SPACING.small,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: RADIUS.small,
  },
  imgWrapperHorizontal: {
    width: 100,
    height: '100%',
  },
  infoHorizontal: {
    flex: 1,
    padding: SPACING.small,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemImg: {
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  title: {
    color: COLORS.primary,
    fontSize: FONTS.sizeCaptionSmall,
    fontWeight: '500',
  },
  subtitle: {
    color: COLORS.primary,
    fontSize: FONTS.sizeBase,
  },
  favoriteBtnWrapper: {
    justifyContent: 'center',
    paddingLeft: 10,
  },
});

export default Item;
