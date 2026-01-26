import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import routes from '../../constants/routes';
import { COLORS } from '../../constants/theme';

// import Account from '../../pages/Account/Account';
// import Actors from '../../pages/Actors/Actors';
// import DetailedActor from '../../pages/DetailedActor/DetailedActor';
// import DetailedDirector from '../../pages/DetailedDirector/DetailedDirector';
// import DetailedMovie from '../../pages/DetailedMovie/DetailedMovie';
// import Directors from '../../pages/Directors/Directors';
// import Favorites from '../../pages/Favorites/Favorites';
import Movies from '../../../app/pages/Movies/Movies';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const BottomNavigation = () => {
  return (
    <Tab.Navigator
      initialRouteName={routes.movies}
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: COLORS.bgPrimary },
        headerTintColor: COLORS.primary,
        tabBarStyle: {
          backgroundColor: COLORS.bgSecondary,
          borderTopColor: 'transparent',
          elevation: 5,
          height: 60,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: COLORS.secondaryActive,
        tabBarInactiveTintColor: '#999',
      }}
    >
      <Tab.Screen
        name={routes.movies}
        component={Movies}
        options={{ title: 'Фильмы' }}
      />
      {/* <Tab.Screen
        name={routes.actors}
        component={Actors}
        options={{ title: 'Актеры' }}
      />
      <Tab.Screen
        name={routes.directors}
        component={Directors}
        options={{ title: 'Режиссеры' }}
      />
      <Tab.Screen
        name={routes.favorites}
        component={Favorites}
        options={{ title: 'Избранное' }}
      />
      <Tab.Screen
        name={routes.account}
        component={Account}
        options={{ title: 'Профиль' }}
      /> */}
    </Tab.Navigator>
  );
};

const MainRouter = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeTabs" component={BottomNavigation} />

      {/* <Stack.Screen
        name={routes.detailedMovie}
        component={DetailedMovie}
        options={{
          headerShown: true,
          title: 'О фильме',
          headerBackTitle: 'Назад',
        }}
      />
      <Stack.Screen
        name={routes.detailedActor}
        component={DetailedActor}
        options={{
          headerShown: true,
          title: 'Об актере',
          headerBackTitle: 'Назад',
        }}
      />
      <Stack.Screen
        name={routes.detailedDirector}
        component={DetailedDirector}
        options={{
          headerShown: true,
          title: 'О режиссере',
          headerBackTitle: 'Назад',
        }}
      /> */}
    </Stack.Navigator>
  );
};

export default MainRouter;
