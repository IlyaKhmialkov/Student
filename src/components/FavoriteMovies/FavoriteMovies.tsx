import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch } from 'react-redux';
import routes from '../../constants/routes';
import { COLORS } from '../../constants/theme';
import useAppSelector from '../../hooks/useAppSelector';
import imageAPI from '../../services/imageAPI';
import serverAPI from '../../services/serverAPI';
import { removeMovieFromFavorites } from '../../store/slices/userSlice';
import { IMovie } from '../../types/serverAPITypes';
import isInArray from '../../utils/isInArray';
import { toggleFavoriteMovie } from '../../utils/toggleFavorites';
import Item from '../Item/Item';

const FavoriteMovies = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const favoritesMovies = useAppSelector(
    (state) => state.userReducer.userInfo?.movies,
  );

  const [movies, setMovies] = useState<IMovie[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const data = await serverAPI.getFavoriteMovies();
      setMovies(data || []);
      setIsLoading(false);
    })();
  }, []);

  const handleToggleFavorites = (id: number) => {
    toggleFavoriteMovie(
      id,
      isInArray(id, favoritesMovies),
      undefined,
      succesRemove,
      unathorizedCallback,
    );
  };

  const succesRemove = (id: number) => {
    dispatch(removeMovieFromFavorites(id));
    setMovies((prev) => prev?.filter((movie) => movie.id !== id));
  };

  const unathorizedCallback = () => {
    router.push(routes.login);
  };

  const handleNavigateToMovie = (id: number) => {
    router.push(`${routes.movies}/${id}`);
  };

  if (isLoading) {
    return <ActivityIndicator size="large" color={COLORS.secondaryActive} />;
  }

  return (
    <View style={styles.container}>
      {movies && movies.length === 0 && (
        <Text style={styles.emptyText}>There is nothing here</Text>
      )}

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2} // Grid Layout (2 колонки)
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Item
              id={item.id}
              handleBtnClickCallback={handleToggleFavorites}
              title={item.title}
              subtitle={item.genre}
              caption={new Date(item.creationDate).getFullYear().toString()}
              image={imageAPI.getImage(item.image!)}
              isActive={isInArray(item.id, favoritesMovies)}
              onPress={() => handleNavigateToMovie(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  itemContainer: {
    width: '48%',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: COLORS.secondary,
  },
});

export default FavoriteMovies;
