import { useNavigation } from '@react-navigation/native';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import routes from '../../constants/routes';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import useAppDispatch from '../../hooks/useAppDispatch';
import useAppSelector from '../../hooks/useAppSelector';
import serverAPI from '../../services/serverAPI';
import {
  changeIsAuthorized,
  changeUserInfo,
} from '../../store/slices/userSlice';

interface IProps {
  toggleBurgerMenu: () => void;
  isBurgerMenuOpened: boolean;
}

const BurgerMenu = ({ toggleBurgerMenu, isBurgerMenuOpened }: IProps) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const isAuth = useAppSelector((state) => state.userReducer.isAuthorized);

  const logout = () => {
    toggleBurgerMenu();
    serverAPI.logout();
    dispatch(changeIsAuthorized(false));
    dispatch(changeUserInfo(undefined));
  };

  const navigateTo = (route: string) => {
    toggleBurgerMenu();
    navigation.navigate(route);
  };

  return (
    <>
      {isBurgerMenuOpened && (
        <Modal
          transparent={true}
          visible={isBurgerMenuOpened}
          animationType="fade"
          onRequestClose={toggleBurgerMenu}
        >
          <TouchableWithoutFeedback onPress={toggleBurgerMenu}>
            <View style={styles.overlay}>
              <TouchableWithoutFeedback>
                <View style={styles.burger_menu}>
                  <View style={styles.burger_menu_list}>
                    <TouchableOpacity
                      onPress={() => navigateTo(routes.movies)}
                      style={styles.link}
                    >
                      <Text style={styles.link_text}>Movies</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => navigateTo(routes.actors)}
                      style={styles.link}
                    >
                      <Text style={styles.link_text}>Actors</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => navigateTo(routes.directors)}
                      style={styles.link}
                    >
                      <Text style={styles.link_text}>Directors</Text>
                    </TouchableOpacity>
                    <View style={styles.line} />
                    {isAuth ? (
                      <>
                        <TouchableOpacity
                          onPress={() => navigateTo(routes.account)}
                          style={styles.link}
                        >
                          <Text style={styles.link_text}>Account</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => navigateTo(routes.favorites)}
                          style={styles.link}
                        >
                          <Text style={styles.link_text}>Favorites</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={logout} style={styles.link}>
                          <Text style={styles.link_text}>Log out</Text>
                        </TouchableOpacity>
                      </>
                    ) : (
                      <>
                        <TouchableOpacity
                          onPress={() => navigateTo(routes.login)}
                          style={styles.link}
                        >
                          <Text style={styles.link_text}>Log In</Text>
                        </TouchableOpacity>
                      </>
                    )}
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  burger_menu: {
    marginTop: 80,
    marginRight: 10,
    padding: SPACING.large,
    backgroundColor: '#343333',
    borderWidth: 2,
    borderColor: '#aaaaaa',
    borderRadius: RADIUS.medium,
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  burger_menu_list: {
    flexDirection: 'column',
    gap: 20,
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
  },
  link_text: {
    color: COLORS.light,
    fontSize: FONTS.sizeBase,
  },
  line: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS.bgPrimary,
  },
});

export default BurgerMenu;
