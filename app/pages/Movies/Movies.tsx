import { Href, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch } from 'react-redux';
import Item from '../../../src/components/Item/Item';
// import Pagination from '../../../src/components/Pagination/Pagination';
// import SearchForm from '../../../src/components/SearchForm/SearchForm';
// import Sorting from '../../../src/components/Sorting/Sorting';
import routes from '../../../src/constants/routes';
import sortOptions from '../../../src/constants/sortOptions';
import useAppSelector from '../../../src/hooks/useAppSelector';
import imageAPI from '../../../src/services/imageAPI';
import serverAPI from '../../../src/services/serverAPI';
import {
  changeMoviesPage,
  changeMoviesSearch,
  changeMoviesSort,
  changeMoviesSortOrder,
  resetMoviesPage,
} from '../../../src/store/slices/searchSlice';

import { COLORS, FONTS } from '../../../src/constants/theme';
import {
  addMovieToFavorites,
  removeMovieFromFavorites,
} from '../../../src/store/slices/userSlice';
import { IMoviesResponse } from '../../../src/types/serverAPITypes';
import isInArray from '../../../src/utils/isInArray';
import { toggleFavoriteMovie } from '../../../src/utils/toggleFavorites';

const Movies = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const favoritesMovies = useAppSelector(
    (state) => state.userReducer.userInfo?.movies,
  );

  const [movies, setMovies] = useState<IMoviesResponse | undefined>(undefined);
  const params = useAppSelector((state) => state.searchReducer.movies);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const data = await serverAPI.getMovies(params);
      setMovies(data);
      setIsLoading(false);
    })();
  }, [params]);

  const currentSortOptionIndex =
    sortOptions.movies.findIndex(
      (option) =>
        option.value.sortBy === params.sortBy &&
        option.value.sortOrder === params.sortOrder,
    ) || 0;

  const handleToggleFavorites = (id: number) => {
    toggleFavoriteMovie(
      id,
      isInArray(id, favoritesMovies),
      succesAdd,
      succesRemove,
      unathorizedCallback,
    );
  };

  const succesAdd = (id: number) => {
    dispatch(addMovieToFavorites(id));
  };

  const succesRemove = (id: number) => {
    dispatch(removeMovieFromFavorites(id));
  };

  const unathorizedCallback = () => {
    router.push(routes.login as Href);
  };

  const handleChangeSearch = (search: string) => {
    dispatch(changeMoviesSearch(search));
    dispatch(resetMoviesPage());
  };

  const handleChangePage = (count: number) => {
    dispatch(changeMoviesPage(params.page + count));
  };

  const handleChangeSorting = (index: number) => {
    dispatch(changeMoviesSort(sortOptions.movies[index].value.sortBy));
    dispatch(changeMoviesSortOrder(sortOptions.movies[index].value.sortOrder));
  };

  const handleNavigateToMovie = (id: number) => {
    router.push(`${routes.movies}/${id}` as Href);
  };

  const renderHeader = () => (
    <View>
      {/* <SearchForm
        handleChangeQuery={handleChangeSearch}
        currentSearchValue={params.search}
      /> */}

      <View style={styles.sortingWrapper}>
        {/* <Sorting
          sortOptions={sortOptions.movies.map((elem) => elem.title)}
          currentSortOptionIndex={currentSortOptionIndex}
          handleChangeSorting={handleChangeSorting}
        /> */}
      </View>

      <Text style={styles.header}>Movies</Text>
    </View>
  );

  const renderFooter = () => {
    if (!movies?.pagination) return null;
    return (
      <View style={styles.paginationWrapper}>
        {/* <Pagination
          pagination={movies.pagination}
          handleChangePage={handleChangePage}
        /> */}
      </View>
    );
  };

  return (
    <View style={styles.movies_page}>
      <FlatList
        data={movies?.data}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.wrapper}
        columnWrapperStyle={styles.columnWrapper}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          isLoading ? (
            <ActivityIndicator size="large" color={COLORS.secondary} />
          ) : null
        }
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
  movies_page: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  wrapper: {
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 20,
    fontSize: FONTS.sizeSubheading,
    textAlign: 'center',
    color: COLORS.primary,
    fontFamily: 'Poppins-Bold',
  },
  sortingWrapper: {
    zIndex: 10,
    marginVertical: 10,
  },
  paginationWrapper: {
    marginTop: 20,
    paddingBottom: 40,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  itemContainer: {
    width: '48%',
  },
});

export default Movies;
