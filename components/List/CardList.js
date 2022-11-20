import React from 'react';
import {StyleSheet, View, Text, Image} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

function CardList({ref, width, title, iconName, iconColor}) {
  const borderRadius = 8;
  return (
    <View style={{...styles.container}}>
      <View
        style={{
          ...styles.textWrapper,
          justifyContent: 'center',
          marginBottom: -32,
          borderTopLeftRadius: borderRadius,
          borderTopRightRadius: borderRadius,
        }}>
        <Text style={{...styles.text, fontSize: 14}}>{title}</Text>
      </View>
      <Image
        style={{width, height: width * 1.5, borderRadius}}
        source={{
          uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/PhodopusSungorus_2.jpg/640px-PhodopusSungorus_2.jpg',
        }}
      />
      <View
        style={{
          ...styles.textWrapper,
          justifyContent: 'space-between',
          marginTop: -32,
          borderBottomLeftRadius: borderRadius,
          borderBottomRightRadius: borderRadius,
        }}>
        <Icon name={iconName} size={16} color={iconColor} />
        <Text style={styles.text}>23</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 8,
  },
  textWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 32,
    paddingHorizontal: 8,
    backgroundColor: 'black',
    opacity: 0.75,
    zIndex: 1,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default CardList;
