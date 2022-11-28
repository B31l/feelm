import React from 'react';
import {StyleSheet, View, Text, Image} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

function CardList({ref, width, borderColor, title, iconName}) {
  const borderWidth = 1;
  const borderRadius = 0;
  return (
    <View style={{...styles.container}}>
      <View
        style={{
          ...styles.textWrapper,
          // opacity: 1,
          justifyContent: 'flex-start',
          margin: borderWidth,
          marginBottom: -32 - borderWidth,
          borderTopLeftRadius: borderRadius,
          borderTopRightRadius: borderRadius,
        }}>
        {/* <Icon name={iconName} size={16} color={borderColor} /> */}
        <Text style={{...styles.text, marginLeft: 4, fontSize: 14}}>
          {title}
        </Text>
      </View>
      <Image
        style={{
          width,
          height: width * 1.5 - 32,
          borderWidth,
          borderRadius,
          borderColor,
        }}
        source={{
          uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/PhodopusSungorus_2.jpg/640px-PhodopusSungorus_2.jpg',
        }}
      />
      {/* <View
        style={{
          ...styles.textWrapper,
          margin: borderWidth,
          marginTop: -32 - borderWidth,
          borderBottomLeftRadius: borderRadius,
          borderBottomRightRadius: borderRadius,
        }}>
        <Text style={styles.text}>23</Text>
      </View> */}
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
    justifyContent: 'center',
    height: 32,
    paddingHorizontal: 8,
    backgroundColor: 'black',
    opacity: 0.75,
    zIndex: 1,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default CardList;
