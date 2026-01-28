import { Redirect } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FavoriteActors from '../../../src/components/FavoriteActors/FavoriteActors';
import FavoriteDirectors from '../../../src/components/FavoriteDirectors/FavoriteDirectors';
import FavoriteMovies from '../../../src/components/FavoriteMovies/FavoriteMovies';
import Loader from '../../../src/components/Loader/Loader';
import Sorting from '../../../src/components/Sorting/Sorting';
import routes from '../../../src/constants/routes';
import { COLORS, FONTS } from '../../../src/constants/theme';
import useAppSelector from '../../../src/hooks/useAppSelector';

const Favorites = () => {
  const options = ['Movies', 'Actors', 'Directors'];
  const [currentOptionIndex, setCurrentOptionIndex] = useState(0);

  const isAuth = useAppSelector((state) => state.userReducer.isAuthorized);

  const handleChangeSorting = (index: number) => {
    setCurrentOptionIndex(index);
  };

  if (isAuth === undefined) {
    return (
      <View style={styles.loadingContainer}>
        <Loader />
      </View>
    );
  }

  if (isAuth === false) {
    return <Redirect href={routes.login} />;
  }

  return (
    <View style={styles.page}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Favorites</Text>
        <Sorting
          sortOptions={options}
          currentSortOptionIndex={currentOptionIndex}
          handleChangeSorting={handleChangeSorting}
        />
      </View>

      <View style={styles.contentContainer}>
        {options[currentOptionIndex] === 'Movies' && <FavoriteMovies />}
        {options[currentOptionIndex] === 'Actors' && <FavoriteActors />}
        {options[currentOptionIndex] === 'Directors' && <FavoriteDirectors />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 10,
    backgroundColor: COLORS.bgPrimary,
    zIndex: 10,
  },
  header: {
    marginBottom: 20,
    fontSize: FONTS.sizeSubheading,
    textAlign: 'center',
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
});

export default Favorites;
