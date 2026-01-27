import { COLORS, FONTS } from '@/src/constants/theme';
import { useRoute } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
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
import useAppSelector from '../../../src/hooks/useAppSelector';
import imageAPI from '../../../src/services/imageAPI';
import serverAPI from '../../../src/services/serverAPI';
import {
  addMovieToFavorites,
  removeMovieFromFavorites,
} from '../../../src/store/slices/userSlice';
import { IMovie } from '../../../src/types/serverAPITypes';
import isInArray from '../../../src/utils/isInArray';
import { toggleFavoriteMovie } from '../../../src/utils/toggleFavorites';

const DetailedMovie = () => {
  const route = useRoute<any>();
  const { id } = route.params;
  const router = useRouter();
  const dispatch = useDispatch();

  const favoritesMovies = useAppSelector(
    (state) => state.userReducer.userInfo?.movies,
  );

  const [movie, setMovie] = useState<IMovie | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!id) return;

    (async () => {
      setIsLoading(true);
      const data = await serverAPI.getMovie(Number(id), errorCallback);
      setMovie(data);
      setIsLoading(false);
    })();
  }, [id]);

  const succesAdd = (id: number) => {
    dispatch(addMovieToFavorites(id));
  };

  const succesRemove = (id: number) => {
    dispatch(removeMovieFromFavorites(id));
  };

  const unathorizedCallback = () => {
    // router.push(routes.login);
  };

  const errorCallback = (message: string) => {
    setError(message);
  };

  const handleToggleFavorite = () => {
    toggleFavoriteMovie(
      movie!.id,
      isInArray(movie!.id, favoritesMovies),
      succesAdd,
      succesRemove,
      unathorizedCallback,
    );
  };

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(routes.movies as any);
    }
  };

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

  if (isLoading) return <Loader />;
  if (error) return <Message message={error} />;
  if (!movie) return null;

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={goBack}
          activeOpacity={0.7}
        >
          <Image
            source={images.goBackIcon}
            style={styles.backIcon}
            tintColor={COLORS.primary}
          />
        </TouchableOpacity>
        <View style={styles.wrapper}>
          <View style={styles.imgInfo}>
            <View style={styles.imgWrapper}>
              <Image
                style={styles.artworkImg}
                source={
                  !imageError && movie.image
                    ? { uri: imageAPI.getImage(movie.image) }
                    : images.imgPlaceholder
                }
                resizeMode="cover"
                onError={() => setImageError(true)}
              />

              <View style={styles.favouriteBtnWrapper}>
                <FavoriteButton
                  isInFavorites={isInArray(movie.id, favoritesMovies)}
                  onClick={handleToggleFavorite}
                />
              </View>
            </View>
            <View style={styles.info}>
              <Text style={styles.title}>{movie.title}</Text>
              <View style={styles.overview}>
                <Text style={styles.overviewTitle}>Overview</Text>
                <InfoRow label="Creation Date: ">
                  {new Date(movie.creationDate).getFullYear().toString()}
                </InfoRow>
                <InfoRow label="Genre: ">{movie.genre}</InfoRow>
                <InfoRow label="Budget: ">{`$${movie.budget}`}</InfoRow>

                <InfoRow label="Director: ">
                  {movie.directors?.map((director, index) => (
                    <Text key={director.id}>
                      <Text
                        style={styles.link}
                        onPress={() =>
                          // router.push(
                          //   `${routes.directors}/${director.id}`,

                          // )

                          console.log('hi')
                        }
                      >
                        {`${director.name} ${director.surname}`}
                      </Text>
                      {index < movie.directors!.length - 1 && ', '}
                    </Text>
                  ))}
                </InfoRow>

                <InfoRow label="Actors: ">
                  {movie.actors?.map((actor, index) => (
                    <Text key={actor.id}>
                      <Text
                        style={styles.link}
                        onPress={() =>
                          router.push(`${routes.actors}/${actor.id}`)
                        }
                      >
                        {`${actor.name} ${actor.surname}`}
                      </Text>
                      {index < movie.actors!.length - 1 && ', '}
                    </Text>
                  ))}
                </InfoRow>
              </View>
            </View>
          </View>
          <View style={styles.descriptionWrapper}>
            <Text style={styles.descriptionTitle}>Description</Text>
            <Text style={styles.description}>{movie.description}</Text>
          </View>
        </View>
        {error && <Message message={error} />}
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
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  overviewItemTitle: {
    fontSize: FONTS.sizeCaptionMedium,
    color: COLORS.secondary,
    fontWeight: '600',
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

export default DetailedMovie;
