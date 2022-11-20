import React from 'react';
import {StyleSheet, ScrollView, View, Text} from 'react-native';

import ScreenHeader from '../../components/Header/ScreenHeader';
import GoSearch from '../../components/Button/GoSearch';
import GoSetting from '../../components/Button/GoSetting';
import GoSignOut from '../../components/Button/GoSignOut';
import BlockTitle from '../../components/Archive/BlockTitle';
import SummaryBlock from '../../components/Archive/SummaryBlock';
import CardListBlock from '../../components/Archive/CardListBlock';

import {useUserContext} from '../../contexts/UserContext';

// 수정 완
function ArchiveTab() {
  const {user} = useUserContext();
  const title = `${user.name.trim()}'s 보관함`;

  return (
    <View style={styles.container}>
      <ScreenHeader title={title} />
      <GoSearch />
      <GoSetting />
      <GoSignOut />
      <ScrollView>
        <BlockTitle left="개요" />
        <SummaryBlock name={user.name} />
        <BlockTitle left="영화" />
        <CardListBlock />
        <BlockTitle left="시리즈" right="생성" icon="add" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    backgroundColor: '#151515',
    paddingHorizontal: 16,
  },
  ImageBackground: {
    width: '100%',
    height: '100%',
  },
  block: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    marginBottom: 16,
    marginHorizontal: 16,
    backgroundColor: '#222',
    borderRadius: 8,
    elevation: 5,
  },
});

export default ArchiveTab;
