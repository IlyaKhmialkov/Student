import { apiPath } from '@/src/constants/serverApiPath';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import routes from '../../../src/constants/routes';
import { COLORS } from '../../../src/constants/theme';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Discover Movies',
    description: 'Find the best movies from all over the world.',
    image: `${apiPath}/3.jpg`,
  },
  {
    id: '2',
    title: 'Meet the Actors',
    description: 'Learn details about your favorite stars.',
    image: `${apiPath}/31.jpg`,
  },
  {
    id: '3',
    title: 'Save Favorites',
    description: 'Create your personal collection of must-watch films.',
    image: `${apiPath}/15.jpg`,
  },
];

const SPACING = 10;
const ITEM_SIZE = width * 0.75;
const SPACER_ITEM_SIZE = (width - ITEM_SIZE) / 2;

export default function WelcomeScreen() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  const data = [{ key: 'left-spacer' }, ...SLIDES, { key: 'right-spacer' }];

  const renderItem = ({ item, index }: any) => {
    if (!item.title) {
      return <View style={{ width: SPACER_ITEM_SIZE }} />;
    }

    const inputRange = [
      (index - 2) * ITEM_SIZE,
      (index - 1) * ITEM_SIZE,
      index * ITEM_SIZE,
    ];

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [100, -50, 100],
      extrapolate: 'clamp',
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.4, 1, 0.4],
      extrapolate: 'clamp',
    });

    return (
      <View style={{ width: ITEM_SIZE }}>
        <Animated.View
          style={[
            styles.posterContainer,
            {
              opacity,
              transform: [{ translateY }],
            },
          ]}
        >
          <Image source={{ uri: item.image }} style={styles.posterImage} />
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </Animated.View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={StyleSheet.absoluteFillObject} />

      <Animated.FlatList
        data={data}
        keyExtractor={(item: any) => item.key || item.id}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_SIZE}
        decelerationRate={0}
        bounces={false}
        contentContainerStyle={{ alignItems: 'center' }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true },
        )}
        scrollEventThrottle={16}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace(routes.movies as any)}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.textLink}
          onPress={() => router.push(routes.login as any)}
        >
          <Text style={styles.textLinkContent}>Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  posterContainer: {
    marginHorizontal: SPACING,
    padding: SPACING * 2,
    alignItems: 'center',
    backgroundColor: COLORS.bgSecondary,
    borderRadius: 34,
    height: height * 0.6,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  posterImage: {
    width: '100%',
    height: 340,
    borderRadius: 24,
    marginBottom: 20,
    resizeMode: 'cover',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: COLORS.primary,
    textAlign: 'center',
    opacity: 0.7,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
    alignItems: 'center',
    gap: 15,
  },
  button: {
    backgroundColor: COLORS.secondaryActive,
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  textLink: {
    padding: 5,
  },
  textLinkContent: {
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },
});
