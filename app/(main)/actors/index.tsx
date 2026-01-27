import { useDispatch } from 'react-redux';
import Item from '../../../src/components/Item/Item';
import Pagination from '../../../src/components/Pagination/Pagination';
// import SearchForm from '../../../../src/components/SearchForm/SearchForm';
// import Sorting from '../../../../src/components/Sorting/Sorting';
import routes from '@/src/constants/routes';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import sortOptions from '../../../src/constants/sortOptions';
import { COLORS, FONTS } from '../../../src/constants/theme';
import useAppSelector from '../../../src/hooks/useAppSelector';
import imageAPI from '../../../src/services/imageAPI';
import serverAPI from '../../../src/services/serverAPI';
import {
  changeActorsPage,
  changeActorsSearch,
  changeActorsSort,
  changeActorsSortOrder,
  resetActorsPage,
} from '../../../src/store/slices/searchSlice';
import {
  addActorToFavorites,
  removeActorFromFavorites,
} from '../../../src/store/slices/userSlice';
import { IActorsResponse } from '../../../src/types/serverAPITypes';
import calculateAge from '../../../src/utils/calculateAge';
import getShortPeriodOfLife from '../../../src/utils/getPeriodOfLife';
import isInArray from '../../../src/utils/isInArray';
import { toggleFavoriteActor } from '../../../src/utils/toggleFavorites';

const Actors = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const favoritesActors = useAppSelector(
    (state) => state.userReducer.userInfo?.actors,
  );

  const [actors, setActors] = useState<IActorsResponse | undefined>(undefined);
  const params = useAppSelector((state) => state.searchReducer.actors);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const data = await serverAPI.getActors(params);
      setActors(data);
      setIsLoading(false);
    })();
  }, [params]);

  const currentSortOptionIndex =
    sortOptions.actors.findIndex(
      (option) =>
        option.value.sortBy === params.sortBy &&
        option.value.sortOrder === params.sortOrder,
    ) || 0;

  const handleToggleFavorites = (id: number) => {
    toggleFavoriteActor(
      id,
      isInArray(id, favoritesActors),
      succesAdd,
      succesRemove,
      unathorizedCallback,
    );
  };

  const succesAdd = (id: number) => {
    dispatch(addActorToFavorites(id));
  };

  const succesRemove = (id: number) => {
    dispatch(removeActorFromFavorites(id));
  };

  const unathorizedCallback = () => {
    // router.push(routes.login);
  };

  const handleChangeSearch = (search: string) => {
    dispatch(changeActorsSearch(search));
    dispatch(resetActorsPage());
  };

  const handleChangePage = (count: number) => {
    dispatch(changeActorsPage(params.page + count));
  };

  const handleChangeSorting = (index: number) => {
    dispatch(changeActorsSort(sortOptions.actors[index].value.sortBy));
    dispatch(changeActorsSortOrder(sortOptions.actors[index].value.sortOrder));
  };

  const handleNavigateToActor = (id: number) => {
    router.push(`${routes.actors}/${id}`);
  };

  const renderHeader = () => (
    <View>
      {/* <SearchForm
          handleChangeQuery={handleChangeSearch}
          currentSearchValue={params.search}
        />

        <Sorting
          sortOptions={sortOptions.actors.map((elem) => elem.title)}
          currentSortOptionIndex={currentSortOptionIndex}
          handleChangeSorting={handleChangeSorting}
        /> */}

      <Text style={styles.header}>Actors</Text>
    </View>
  );

  const renderFooter = () => {
    if (!actors?.pagination) return null;
    return (
      <View style={styles.paginationWrapper}>
        <Pagination
          pagination={actors.pagination}
          handleChangePage={handleChangePage}
        />
      </View>
    );
  };

  return (
    <View style={styles.actorsPage}>
      <FlatList
        data={actors?.data}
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
              isActive={isInArray(item.id, favoritesActors)}
              onPress={() => handleNavigateToActor(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  actorsPage: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  wrapper: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 20,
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

export default Actors;
