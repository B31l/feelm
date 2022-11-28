import React from 'react';
import {StyleSheet, View, ImageBackground} from 'react-native';

function MyTabBacground({imageURL, height = 240}) {
  return (
    <View style={{...styles.container, height}}>
      <ImageBackground
        style={{...styles.image, height}}
        source={{uri: imageURL}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: 'black',
  },
  image: {
    width: '100%',
    position: 'absolute',
    opacity: 0.5,
    zIndex: 100,
  },
});

export default MyTabBacground;
