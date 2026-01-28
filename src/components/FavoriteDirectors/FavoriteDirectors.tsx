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
import { removeDirectorFromFavorites } from '../../store/slices/userSlice';
import { IDirector } from '../../types/serverAPITypes';
import calculateAge from '../../utils/calculateAge';
import getShortPeriodOfLife from '../../utils/getPeriodOfLife';
import isInArray from '../../utils/isInArray';
import { toggleFavoriteDirector } from '../../utils/toggleFavorites';
import Item from '../Item/Item';

const FavoriteDirectors = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const favoritesDirectors = useAppSelector(
    (state) => state.userReducer.userInfo?.directors,
  );

  const [directors, setDirectors] = useState<IDirector[] | undefined>(
    undefined,
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const data = await serverAPI.getFavoriteDirectors();
      setDirectors(data || []);
      setIsLoading(false);
    })();
  }, []);

  const handleToggleFavorites = (id: number) => {
    toggleFavoriteDirector(
      id,
      isInArray(id, favoritesDirectors),
      undefined,
      succesRemove,
      unathorizedCallback,
    );
  };

  const succesRemove = (id: number) => {
    dispatch(removeDirectorFromFavorites(id));
    setDirectors((prev) => prev?.filter((elem) => elem.id !== id));
  };

  const unathorizedCallback = () => {
    router.push(routes.login);
  };

  const handleNavigateToDirector = (id: number) => {
    router.push(`${routes.directors}/${id}`);
  };

  if (isLoading) {
    return <ActivityIndicator size="large" color={COLORS.secondaryActive} />;
  }

  return (
    <View style={styles.container}>
      {directors && directors.length === 0 && (
        <Text style={styles.emptyText}>There is nothing here</Text>
      )}

      <FlatList
        data={directors}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Item
              id={item.id}
              handleBtnClickCallback={handleToggleFavorites}
              title={`${item.name} ${item.surname}`}
              subtitle={
                item.dateOfDeath
                  ? `${getShortPeriodOfLife(item.birthday, item.dateOfDeath)} (${calculateAge(item.birthday, item.dateOfDeath)} years)`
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
  container: { flex: 1 },
  listContent: { paddingBottom: 20 },
  columnWrapper: { justifyContent: 'space-between', marginBottom: 20 },
  itemContainer: { width: '48%' },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: COLORS.secondary,
  },
});

export default FavoriteDirectors;
