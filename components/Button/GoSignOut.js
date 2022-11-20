import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import {useUserContext} from '../../contexts/UserContext';
import auth from '@react-native-firebase/auth';

/** 검색 */
function GoSignOut({color = 'white'}) {
  const navigation = useNavigation();
  const {user, setUser} = useUserContext();
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Icon
          name="logout"
          size={20}
          color={color}
          onPress={() => {
            console.log('로그아웃');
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
