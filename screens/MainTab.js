import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import NowTab from './Tab/NowTab';
import SeriesTab from './Tab/SeriesTab';
import ArchiveTab from './Tab/ArchiveTab';

const Tab = createBottomTabNavigator();

function MainTab() {
  const screenOptions = {
    tabBarActiveTintColor: '#ff7f00',
    tabBarInactiveTintColor: 'black',
    tabBarLabelStyle: {
      fontSize: 12,
    },
    tabBarStyle: {
      height: 48,
      paddingHorizontal: 32,
      backgroundColor: '#fafafa',
    },
    // tabBarShowLabel: false,
  };

  const headerOptions = iconName => ({
    headerShown: false,
    tabBarIcon: ({color}) => <Icon name={iconName} color={color} size={24} />,
  });

  return (
    <Tab.Navigator initialRouteName="상영작" screenOptions={screenOptions}>
      <Tab.Screen
        name="상영작" //
        component={NowTab}
        options={headerOptions('tv')}
      />
      <Tab.Screen
        name="시리즈"
        component={SeriesTab}
        options={headerOptions('style')}
      />
      <Tab.Screen
        name="보관함"
        component={ArchiveTab}
        options={headerOptions('person')}
      />
    </Tab.Navigator>
  );
}

export default MainTab;
