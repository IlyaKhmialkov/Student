import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch } from 'react-redux';
import FavoriteButton from '../../../src/components/FavoriteButton/FavoriteButton';
import Loader from '../../../src/components/Loader/Loader';
import Message from '../../../src/components/Message/Message';
import images from '../../../src/constants/images';
import routes from '../../../src/constants/routes';
import { COLORS, FONTS } from '../../../src/constants/theme';
import useAppSelector from '../../../src/hooks/useAppSelector';
import imageAPI from '../../../src/services/imageAPI';
import serverAPI from '../../../src/services/serverAPI';
import {
  addDirectorToFavorites,
  removeDirectorFromFavorites,
} from '../../../src/store/slices/userSlice';
import { IDirector } from '../../../src/types/serverAPITypes';
import calculateAge from '../../../src/utils/calculateAge';
import isInArray from '../../../src/utils/isInArray';
import { toggleFavoriteDirector } from '../../../src/utils/toggleFavorites';

const InfoRow = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <View style={styles.overviewItem}>
    <Text style={styles.overviewItemTitle}>{label}</Text>
    <Text style={styles.overviewItemValue}>{children}</Text>
  </View>
);

const DetailedDirector = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const favoritesDirectors = useAppSelector(
    (state) => state.userReducer.userInfo?.directors,
  );

  const [director, setDirector] = useState<IDirector | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const data = await serverAPI.getDirector(Number(id), errorCallback);
      setDirector(data);
      setIsLoading(false);
    })();
  }, []);

  const succesAdd = (id: number) => {
    dispatch(addDirectorToFavorites(id));
  };

  const succesRemove = (id: number) => {
    dispatch(removeDirectorFromFavorites(id));
  };

  const unathorizedCallback = () => {
    router.push(routes.login);
  };

  const errorCallback = (message: string) => {
    setError(message);
  };

  const handleToggleFavorite = () => {
    toggleFavoriteDirector(
      director!.id,
      isInArray(director!.id, favoritesDirectors),
      succesAdd,
      succesRemove,
      unathorizedCallback,
    );
  };

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(routes.directors as any);
    }
  };

  if (isLoading) return <Loader />;
  if (error) return <Message message={error} />;
  if (!director) return null;

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={goBack}
          activeOpacity={0.7}
        >
          <Image source={images.goBackIcon} style={styles.backIcon} />
        </TouchableOpacity>

        <View style={styles.wrapper}>
          <View style={styles.imgInfo}>
            <View style={styles.imgWrapper}>
              <Image
                style={styles.artworkImg}
                source={
                  !imageError && director.image
                    ? { uri: imageAPI.getImage(director.image) }
                    : images.imgPlaceholder
                }
                resizeMode="cover"
                onError={() => setImageError(true)}
              />

              <View style={styles.favouriteBtnWrapper}>
                <FavoriteButton
                  isInFavorites={isInArray(director.id, favoritesDirectors)}
                  onClick={handleToggleFavorite}
                />
              </View>
            </View>
            <View style={styles.info}>
              <Text
                style={styles.title}
              >{`${director.name} ${director.surname}`}</Text>

              <View style={styles.overview}>
                <Text style={styles.overviewTitle}>Overview</Text>

                <InfoRow label="Age: ">
                  {director.dateOfDeath
                    ? `${calculateAge(director.birthday, director.dateOfDeath)} years`
                    : `${calculateAge(director.birthday, director.dateOfDeath)} years`}
                </InfoRow>

                <InfoRow label="Birthday: ">{director.birthday}</InfoRow>

                {director.dateOfDeath && (
                  <InfoRow label="Date of death: ">
                    {director.dateOfDeath}
                  </InfoRow>
                )}

                <InfoRow label="Place of birth: ">
                  {director.placeOfBirth}
                </InfoRow>
                <InfoRow label="Movies: ">
                  {director.movies?.map((movie, index) => (
                    <Text key={movie.id}>
                      <Text
                        style={styles.link}
                        onPress={() =>
                          router.push(`${routes.movies}/${movie.id}` as any)
                        }
                      >
                        {movie.title}
                      </Text>
                      {index < director.movies!.length - 1 ? ', ' : ''}
                    </Text>
                  ))}
                </InfoRow>
              </View>
            </View>
          </View>
          <View style={styles.descriptionWrapper}>
            <Text style={styles.descriptionTitle}>Description</Text>
            <Text style={styles.description}>{director.description}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  wrapper: {
    paddingHorizontal: 20,
    paddingTop: 70,
  },
  backBtn: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 40,
    height: 40,
    backgroundColor: COLORS.bgSecondary,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.primary,
  },
  imgInfo: {
    flexDirection: 'column',
    gap: 30,
  },
  imgWrapper: {
    position: 'relative',
    width: '100%',
    alignItems: 'center',
  },
  artworkImg: {
    width: '100%',
    height: 450,
    borderRadius: 12,
  },
  favouriteBtnWrapper: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 50,
    padding: 5,
  },
  info: {
    gap: 20,
  },
  title: {
    fontSize: FONTS.sizeHeading,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
  },
  overview: {
    gap: 12,
  },
  overviewTitle: {
    fontSize: FONTS.sizeSubheading,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 5,
  },
  overviewItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  overviewItemTitle: {
    fontSize: FONTS.sizeCaptionMedium,
    color: COLORS.secondary,
    fontWeight: '600',
    marginRight: 5,
  },
  overviewItemValue: {
    fontSize: FONTS.sizeCaptionMedium,
    color: COLORS.primary,
    flex: 1,
  },
  link: {
    color: COLORS.secondaryActive,
    textDecorationLine: 'underline',
  },
  descriptionWrapper: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.bgSecondary,
  },
  descriptionTitle: {
    fontSize: FONTS.sizeSubheading,
    textAlign: 'center',
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  description: {
    marginTop: 15,
    fontSize: FONTS.sizeCaptionMedium,
    color: COLORS.primary,
    lineHeight: 24,
    textAlign: 'justify',
  },
});

export default DetailedDirector;
