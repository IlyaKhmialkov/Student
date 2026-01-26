import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { COLORS, FONTS } from '../../constants/theme';

interface IProps {
  page: number;
  gap: number;
  handleChangePageCallback: (count: number) => void;
}

const PaginationItem = ({ page, gap, handleChangePageCallback }: IProps) => {
  const isActive = gap === 0;

  const handleChangePage = () => {
    if (isActive) {
      return;
    }

    handleChangePageCallback(gap);
  };

  return (
    <TouchableOpacity
      onPress={handleChangePage}
      activeOpacity={0.7}
      disabled={isActive}
      style={[styles.paginationItem, isActive && styles.activeItem]}
    >
      <Text style={[styles.text, isActive && styles.activeText]}>{page}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  paginationItem: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  activeItem: {
    backgroundColor: COLORS.secondaryActive,
  },
  text: {
    fontSize: FONTS.sizeCaptionMedium,
    color: COLORS.primary,
  },
  activeText: {
    color: COLORS.light,
    fontWeight: 'bold',
  },
});

export default PaginationItem;
