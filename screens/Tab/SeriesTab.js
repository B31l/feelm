import React from 'react';
import {StyleSheet, ScrollView, View} from 'react-native';
import ScreenHeader from '../../components/Header/ScreenHeader';
import GoSearch from '../../components/Header/GoSearch';
import CustomSeries from '../../components/Section/CustomSeries';

function SeriesTab() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="시리즈" />
      <GoSearch />
      <ScrollView style={styles.section} showsVerticalScrollIndicator={false}>
        <CustomSeries propsId={1} />
        <CustomSeries propsId={2} />
        <CustomSeries propsId={3} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 96,
    backgroundColor: '#fafafa',
  },
  section: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default SeriesTab;
