import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {StyleSheet, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

function GoBack({color}) {
  const navigation = useNavigation();
  return (
    <Pressable style={styles.container} onPress={() => navigation.pop()}>
      <Icon name="arrow-back" size={20} color={color} />
    </Pressable>
  );
}

GoBack.defaultProps = {
  color: 'white',
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: 48,
    left: 8,
    zIndex: 1,
    width: 32,
    height: 32,
  },
});

export default GoBack;
