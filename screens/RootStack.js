import React, {useEffect} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useUserContext} from '../contexts/UserContext';
// import {getUser} from '../lib/users';
import {subscribeAuth} from '../lib/auth';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import SplashScreen from 'react-native-splash-screen';

/* Sign */
import SignScreen from './Stack/SignScreen';
import WelcomeScreen from './Stack/WelcomeScreen';
import MainTab from './MainTab';

/* Stack */
import SearchScreen from './Stack/SearchScreen';
import SettingScreen from './Stack/SettingScreen';

/* Info */
import ActorInfo from './Info/ActorInfo';
import DirectorInfo from './Info/DirectorInfo';
import MovieInfo from './Info/MovieInfo';
import SeriesInfo from './Info/SeriesInfo';

const Stack = createNativeStackNavigator();
export const usersCollection = firestore().collection('users');
export async function getUser(id) {
  const doc = await usersCollection.doc(id).get();
  return doc.data();
}

function RootStack() {
  SplashScreen.hide();
  const {user, setUser} = useUserContext();
  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async currentUser => {
      unsubscribe();
      if (!currentUser) {
        // SplashScreen.hide();
        return;
      }

      const profile = await getUser(currentUser.uid);
      console.log('profile', profile);
      if (!profile) {
        return;
      }
      setUser(profile);
    });
  }, [setUser]);

  return (
    <Stack.Navigator>
      {user ? (
        <>
          <Stack.Screen
            name="MainTab"
            component={MainTab}
            options={{headerShown: false}}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Sign"
            component={SignScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{headerShown: false}}
          />
        </>
      )}
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Setting"
        component={SettingScreen}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="ActorInfo"
        component={ActorInfo}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="DirectorInfo"
        component={DirectorInfo}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MovieInfo"
        component={MovieInfo}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SeriesInfo"
        component={SeriesInfo}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}

export default RootStack;
