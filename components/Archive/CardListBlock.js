import React from 'react';
import {StyleSheet, View, Text, Dimensions} from 'react-native';
import CardList from '../List/CardList';

function CardListBlock() {
  const windowWidth = Math.round(Dimensions.get('window').width);
  const width = (windowWidth - 16 - 16) / 4;
  return (
    <View style={styles.container}>
      <CardList
        width={width}
        borderColor="#FFD63F"
        title="좋아요"
        iconName="favorite"
      />
      <CardList
        width={width}
        borderColor="#FFD63F"
        title="보고 싶어요"
        iconName="bookmark"
      />
      <CardList
        width={width}
        borderColor="#FFD63F"
        title="봤어요"
        iconName="visibility"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
});
export default CardListBlock;
