import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {StyleSheet, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

function GoSearch({color}) {
  const navigation = useNavigation();
  return (
    <Pressable
      style={styles.container}
      onPress={() => navigation.navigate('Search')}>
      <Icon name="search" size={20} color={color} />
    </Pressable>
  );
}

GoSearch.defaultProps = {
  color: 'black',
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: 48,
    right: 8,
    zIndex: 1,
    width: 32,
    height: 32,
  },
});

export default GoSearch;
