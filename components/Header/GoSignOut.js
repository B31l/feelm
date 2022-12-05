import React from 'react';
import {useUserContext} from '../../contexts/UserContext';
import {StyleSheet, Pressable, BackHandler} from 'react-native';
import auth from '@react-native-firebase/auth';

import {} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

function GoSignOut({color}) {
  const {setUser} = useUserContext();
  const onPress = () => {
    auth().signOut();
    setUser(null);
    BackHandler.exitApp();
  };

  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Icon name="logout" size={20} color={color} />
    </Pressable>
  );
}

GoSignOut.defaultProps = {
  color: 'black',
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: 48,
    right: 48,
    zIndex: 1,
    width: 32,
    height: 32,
  },
});

export default GoSignOut;
