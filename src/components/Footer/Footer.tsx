import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../constants/theme';

const Footer = () => {
  return (
    <View style={styles.footer}>
      <View style={styles.wrapper}>
        <Text style={styles.appName}>Movie-Map</Text>
        <View style={styles.info}>
          <Text style={styles.author}>Ilya Khmialkov & Arthur Iorbalidi</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: COLORS.bgSecondary,
    width: '100%',
  },
  wrapper: {
    padding: SPACING.large,
    minHeight: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: {
    fontSize: FONTS.sizeCaptionMedium,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  info: {
    maxWidth: '60%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  author: {
    fontSize: FONTS.sizeBase,
    color: COLORS.primary,
    textAlign: 'right',
  },
});

export default Footer;
