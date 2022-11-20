import React from 'react';
import {StyleSheet, View, Text, Dimensions} from 'react-native';
import CardList from '../List/CardList';

function CardListBlock() {
  const windowWidth = Math.round(Dimensions.get('window').width);
  const width = (windowWidth - 32 - 16) / 3;
  return (
    <View style={styles.container}>
      <CardList
        width={width}
        title="좋아요"
        iconName="favorite"
        iconColor="#FFD63F"
      />
      <CardList
        width={width}
        title="보고 싶어요"
        iconName="bookmark"
        iconColor="#FFD63F"
      />
      <CardList
        width={width}
        title="봤어요"
        iconName="visibility"
        iconColor="#FFD63F"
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
