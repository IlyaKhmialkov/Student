import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../constants/theme';

const Footer = () => {
  return (
    <View style={styles.footer}>
      <View style={styles.wrapper}>
        <Text style={styles.appName}>movie-map</Text>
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
    minHeight: 127,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
    flexDirection: 'column',
  },
  appName: {
    fontSize: FONTS.sizeSubheading,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  author: {
    fontSize: FONTS.sizeCaptionSmall,
    color: COLORS.primary,
    textAlign: 'center',
  },
});

export default Footer;
