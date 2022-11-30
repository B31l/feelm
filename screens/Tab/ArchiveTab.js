import React, {useState} from 'react';
import {StyleSheet, View, Text} from 'react-native';
import ScreenHeader from '../../components/Header/ScreenHeader';
import GoSearch from '../../components/Header/GoSearch';
import GoSetting from '../../components/Header/GoSetting';
import GoSignOut from '../../components/Header/GoSignOut';
import BlockTitle from '../../components/Archive/BlockTitle';
import {useUserContext} from '../../contexts/UserContext';
import SeriesCreated from '../../components/Archive/SeriesCreated';
import MoviesCollection from '../../components/Archive/MoviesCollection';

function ArchiveTab() {
  const {user} = useUserContext();
  const title = `${user?.name.trim()}'s 보관함`;
  return (
    <View style={styles.container}>
      <ScreenHeader title={title} />
      <GoSearch />
      <GoSetting />
      <GoSignOut />

      <View style={styles.section}>
        <MoviesCollection />
        <SeriesCreated />
        <BlockTitle left="좋아요 표시한 시리즈" />
      </View>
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
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#fafafa',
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
  series: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 64,
    marginTop: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#ff7f00',
    backgroundColor: '#fafafa',
  },
  text: {
    default: {
      fontSize: 12,
      fontWeight: 'bold',
      color: 'black',
    },
    seriesTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: 'black',
    },
    movieTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: 'black',
    },
  },
  titleWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 32,
    marginTop: 16,
    marginBottom: 8,
  },

  modal: {
    width: '100%',
    height: 240,
    // justifyContent: 'center',
    backgroundColor: '#fafafa',
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  seriesTitleWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 32,
    marginTop: 16,
    marginBottom: 8,
  },
  close: {
    position: 'absolute',
    top: 16,
    right: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
  },
  textInput: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 48,
    borderWidth: 2,
    borderRadius: 4,
    borderColor: '#ff7f00',
    marginBottom: 8,
    paddingHorizontal: 16,
  },

  pressable: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderWidth: 2,
    borderRadius: 4,
    borderColor: '#ff7f00',
    backgroundColor: '#ff7f00',
  },

  icon: {
    close: {
      position: 'absolute',
      top: 16,
      right: 8,
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
    },
    delete: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      marginRight: 8,
      zIndex: 444,
    },
  },
});

export default ArchiveTab;
