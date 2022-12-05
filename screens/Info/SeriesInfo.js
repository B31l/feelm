import React, {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';

import {
  StyleSheet,
  Dimensions,
  View,
  Text,
  Image,
  Pressable,
  FlatList,
} from 'react-native';
import ScreenHeader from '../../components/Header/ScreenHeader';
import GoBack from '../../components/Header/GoBack';
import GoSearch from '../../components/Header/GoSearch';
import BlockTitle from '../../components/Archive/BlockTitle';
import Icon from 'react-native-vector-icons/MaterialIcons';
import firestore from '@react-native-firebase/firestore';

/* firestore 의 users 의 collection */
const usersCollection = firestore().collection('users');
const seriesCollection = firestore().collection('series');

/** create user data (by id, name) */
const createUser = ({
  id,
  name,
  refMoviesLike,
  refMoviesPlan,
  refMoviesDone,
  refSeriesLike,
  refSeriesCreated,
}) => {
  usersCollection.doc(id).set({
    id,
    name,
    refMoviesLike,
    refMoviesPlan,
    refMoviesDone,
    refSeriesLike,
    refSeriesCreated,
  });
};

const createSeries = ({id, name, creator, like, refMovies, score}) => {
  seriesCollection.doc(id).set({
    id,
    name,
    creator,
    like,
    refMovies,
    score,
  });
};

const WINDOW_WIDTH = Math.round(Dimensions.get('window').width);
const IMAGE_WIDTH = (WINDOW_WIDTH - 24) / 4;
const IMAGE_HEIGHT = IMAGE_WIDTH * 1.5;

function SeriesInfo({route}) {
  const navigation = useNavigation();
  const [data, setData] = useState();

  useEffect(() => {
    seriesCollection
      .doc(route.params.seriesId)
      .get()
      .then(doc => setData(doc.data()));
  }, [route.params.seriesId]);

  const renderItem = ({item}) => {
    return (
      <Pressable
        style={styles.block}
        onPress={() => {
          navigation.push('MovieInfo', {movieId: item.movieId});
        }}>
        <Image
          style={styles.moviePosterImage}
          source={{
            uri:
              item.moviePosterImg ||
              'https://cdn.icon-icons.com/icons2/3062/PNG/512/clapperboard_cinema_icon_190812.png',
          }}
        />
        <Text
          style={[styles.text.black, styles.text.small, styles.text.bold]}
          numberOfLines={1}>
          {item.movieTitle}
        </Text>
        <Text style={[styles.text.black, styles.text.small]}>
          {item.movieReleaseDate}
        </Text>
      </Pressable>
    );
  };

  return (
    <>
      <ScreenHeader title={data?.name} color="white" align />
      <GoBack />
      <GoSearch color="white" />
      <View style={styles.container}>
        <View style={styles.section}>
          <View style={styles.information}>
            <Text style={styles.text.creator}>{data?.creator}에서 제공</Text>
            <View
              style={{flexDirection: 'row', alignItems: 'center', height: 24}}>
              <Icon name="thumb-up" size={24} color="black" />
              <Text style={styles.text.like}>{data?.like}</Text>
            </View>
          </View>
          <View style={styles.sep} />
          <BlockTitle left="시리즈에 포함된 영화" />
          <FlatList
            style={{marginHorizontal: -20}}
            data={data?.refMovies}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            numColumns={4}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#151515',
    paddingTop: 96,
  },

  block: {
    width: IMAGE_WIDTH,
    marginHorizontal: 4,
  },
  information: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 32,
  },

  moviePosterImage: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    borderWidth: 1,
    borderColor: '#c0c0c0',
  },

  section: {
    width: '100%',
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#fafafa',
    paddingTop: 16,
  },
  sep: {
    height: 1,
    marginTop: 16,
    backgroundColor: '#c0c0c0',
  },
  text: {
    white: {color: 'white'},
    black: {color: 'black'},
    small: {fontSize: 12},
    bold: {fontWeight: 'bold'},
    creator: {
      alignSelf: 'center',
      fontSize: 18,
      fontWeight: 'bold',
      color: '#333',
    },
    like: {
      marginLeft: 8,
      fontSize: 18,
      fontWeight: 'bold',
      color: 'black',
    },
  },
});

export default SeriesInfo;
