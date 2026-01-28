import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { COLORS, FONTS } from '../../constants/theme';

interface IProps {
  text: string;
  style?: ViewStyle;
  appearence?: 'success' | 'error' | 'normal';
}

const ModalMessage = ({ text, style, appearence = 'normal' }: IProps) => {
  const getTextStyle = () => {
    switch (appearence) {
      case 'success':
        return styles.successText;
      case 'error':
        return styles.errorText;
      case 'normal':
      default:
        return styles.normalText;
    }
  };

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.text, getTextStyle()]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: FONTS.sizeBase,
    textAlign: 'center',
    fontWeight: '500',
  },
  successText: {
    color: COLORS.secondaryActive,
  },
  errorText: {
    color: COLORS.errors,
  },
  normalText: {
    color: COLORS.primary,
  },
});

export default ModalMessage;
