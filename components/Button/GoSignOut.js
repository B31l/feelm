import React from 'react';
import {BackHandler} from 'react-native';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import {useUserContext} from '../../contexts/UserContext';
import auth from '@react-native-firebase/auth';

/** 검색 */
function GoSignOut({color = 'white'}) {
  const {setUser} = useUserContext();
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Icon
          name="logout"
          size={20}
          color={color}
          onPress={() => {
            auth().signOut();
            setUser(null);
            BackHandler.exitApp();
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    justifyContent: 'center',
    top: 48,
    right: 88,
    zIndex: 1,
    width: 32,
    height: 32,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
  },
});

export default GoSignOut;
