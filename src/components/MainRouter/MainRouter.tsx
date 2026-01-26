import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import routes from '../../constants/routes';

// import Account from '../../pages/Account/Account';
// import Actors from '../../pages/Actors/Actors';
// import DetailedActor from '../../pages/DetailedActor/DetailedActor';
// import DetailedDirector from '../../pages/DetailedDirector/DetailedDirector';
// import DetailedMovie from '../../pages/DetailedMovie/DetailedMovie';
// import Directors from '../../pages/Directors/Directors';
// import Favorites from '../../pages/Favorites/Favorites';
import MainLayout from '@/src/layouts/MainLayout/MainLayout';
import Movies from '../../../app/pages/Movies/Movies';

const Stack = createNativeStackNavigator();

const ProtectedStack = () => {
  return (
    <MainLayout>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={routes.movies} component={Movies} />
        <Stack.Screen
          name={routes.actors}
          // component={Actors}
          component={Movies}
        />
        <Stack.Screen
          name={routes.directors}
          // component={Directors}
          component={Movies}
        />
        <Stack.Screen
          name={routes.account}
          // component={Account}
          component={Movies}
        />
        <Stack.Screen
          name={routes.detailedMovie}
          component={Movies}
          // component={DetailedMovie}
        />
        <Stack.Screen
          name={routes.favorites}
          component={Movies}
          // component={Favorites}
        />
        <Stack.Screen
          name={routes.detailedActor}
          component={Movies}
          // component={DetailedActor}
        />
        <Stack.Screen
          name={routes.detailedDirector}
          component={Movies}
          // component={DetailedDirector}
        />
      </Stack.Navigator>
    </MainLayout>
  );
};

const MainRouter = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="App" component={ProtectedStack} />
    </Stack.Navigator>
  );
};

export default MainRouter;
