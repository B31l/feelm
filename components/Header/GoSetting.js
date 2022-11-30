import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {StyleSheet, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

function GoSetting({color}) {
  const navigation = useNavigation();
  return (
    <Pressable
      style={styles.container}
      onPress={() => navigation.navigate('Setting')}>
      <Icon name="settings" size={20} color={color} />
    </Pressable>
  );
}

GoSetting.defaultProps = {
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

export default GoSetting;
