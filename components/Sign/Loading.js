import React from 'react';
import {StyleSheet, View, Image} from 'react-native';

function Loading() {
  return (
    <View style={styles.container}>
      <Image style={styles.image} source={require('../../assets/feelm.png')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    // position: 'absolute',
    // zIndex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#151515',
  },
  image: {
    width: 128,
    height: 128,
  },
});

export default Loading;
