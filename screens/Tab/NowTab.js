import React from 'react';
import {StyleSheet, View} from 'react-native';
import ScreenHeader from '../../components/Header/ScreenHeader';
import GoSearch from '../../components/Header/GoSearch';
import NowList from '../../components/List/NowList';

function NowTab() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="상영작" />
      <GoSearch />
      <NowList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 96,
    backgroundColor: '#fafafa',
  },
});

export default NowTab;
