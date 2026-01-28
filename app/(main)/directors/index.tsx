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
import Item from '../../../src/components/Item/Item';
import Pagination from '../../../src/components/Pagination/Pagination';
import SearchForm from '../../../src/components/SearchForm/SearchForm';
import Sorting from '../../../src/components/Sorting/Sorting';
import routes from '../../../src/constants/routes';
import sortOptions from '../../../src/constants/sortOptions';
import { COLORS, FONTS } from '../../../src/constants/theme';
import useAppSelector from '../../../src/hooks/useAppSelector';
import imageAPI from '../../../src/services/imageAPI';
import serverAPI from '../../../src/services/serverAPI';
import {
  changeDirectorsPage,
  changeDirectorsSearch,
  changeDirectorsSort,
  changeDirectorsSortOrder,
  resetDirectorsPage,
} from '../../../src/store/slices/searchSlice';
import {
  addDirectorToFavorites,
  removeDirectorFromFavorites,
} from '../../../src/store/slices/userSlice';
import { IDirectorsResponse } from '../../../src/types/serverAPITypes';
import calculateAge from '../../../src/utils/calculateAge';
import getShortPeriodOfLife from '../../../src/utils/getPeriodOfLife';
import isInArray from '../../../src/utils/isInArray';
import { toggleFavoriteDirector } from '../../../src/utils/toggleFavorites';

const Directors = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const favoritesDirectors = useAppSelector(
    (state) => state.userReducer.userInfo?.directors,
  );

  const [directors, setDirectors] = useState<IDirectorsResponse | undefined>(
    undefined,
  );

  const params = useAppSelector((state) => state.searchReducer.directors);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const data = await serverAPI.getDirectors(params);
      setDirectors(data);
      setIsLoading(false);
    })();
  }, [params]);

  const handleToggleFavorites = (id: number) => {
    toggleFavoriteDirector(
      id,
      isInArray(id, favoritesDirectors),
      succesAdd,
      succesRemove,
      unathorizedCallback,
    );
  };

  const currentSortOptionIndex =
    sortOptions.directors.findIndex(
      (option) =>
        option.value.sortBy === params.sortBy &&
        option.value.sortOrder === params.sortOrder,
    ) || 0;

  const succesAdd = (id: number) => {
    dispatch(addDirectorToFavorites(id));
  };

  const succesRemove = (id: number) => {
    dispatch(removeDirectorFromFavorites(id));
  };

  const unathorizedCallback = () => {
    router.push(routes.login);
  };

  const handleChangeSearch = (search: string) => {
    dispatch(changeDirectorsSearch(search));
    dispatch(resetDirectorsPage());
  };

  const handleChangePage = (count: number) => {
    dispatch(changeDirectorsPage(params.page + count));
  };

  const handleChangeSorting = (index: number) => {
    dispatch(changeDirectorsSort(sortOptions.directors[index].value.sortBy));
    dispatch(
      changeDirectorsSortOrder(sortOptions.directors[index].value.sortOrder),
    );
  };

  const handleNavigateToDirector = (id: number) => {
    router.push(`${routes.directors}/${id}`);
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>Directors</Text>
      <SearchForm
        handleChangeQuery={handleChangeSearch}
        currentSearchValue={params.search}
      />

      <Sorting
        sortOptions={sortOptions.directors.map((elem) => elem.title)}
        currentSortOptionIndex={currentSortOptionIndex}
        handleChangeSorting={handleChangeSorting}
      />
    </View>
  );

  const renderFooter = () => {
    if (!directors?.pagination) return null;
    return (
      <View style={styles.paginationWrapper}>
        <Pagination
          pagination={directors.pagination}
          handleChangePage={handleChangePage}
        />
      </View>
    );
  };

  return (
    <View style={styles.page}>
      <FlatList
        data={directors?.data}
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
              title={`${item.name} ${item.surname}`}
              subtitle={
                item.dateOfDeath
                  ? `${getShortPeriodOfLife(
                      item.birthday,
                      item.dateOfDeath,
                    )} (${calculateAge(item.birthday, item.dateOfDeath)} years)`
                  : `${calculateAge(item.birthday, item.dateOfDeath)} years`
              }
              image={imageAPI.getImage(item.image!)}
              isActive={isInArray(item.id, favoritesDirectors)}
              onPress={() => handleNavigateToDirector(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  wrapper: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerContainer: {
    marginBottom: 20,
  },
  headerTitle: {
    marginTop: 25,
    fontSize: FONTS.sizeSubheading,
    textAlign: 'center',
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  itemContainer: {
    width: '48%',
  },
  paginationWrapper: {
    marginTop: 10,
    marginBottom: 20,
  },
});

export default Directors;
