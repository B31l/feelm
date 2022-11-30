import React, {useState, useEffect} from 'react';
import {StyleSheet, Dimensions, Pressable, Text} from 'react-native';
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

const createSeries = ({id, name, creator, like, refMovies}) => {
  seriesCollection.doc(id).set({
    id,
    name,
    creator,
    like,
    refMovies,
  });
};

const WINDOW_WIDTH = Math.round(Dimensions.get('window').width);
const BLOCK_WIDTH = (WINDOW_WIDTH - 88) / 2;

function GoSeriesBlock({movieId, seriesId}) {
  const [series, setSeries] = useState();
  useEffect(() => {
    seriesCollection
      .doc(seriesId)
      .get()
      .then(item => setSeries(item.data()));
  }, [seriesId]);
  console.log(seriesId);

  return (
    <Pressable
      style={{
        ...styles.container,
        backgroundColor: series?.refMovies.includes(movieId)
          ? '#ff7f00'
          : '#fafafa',
      }}
      onPress={() => {
        const tempSeries = series?.refMovies.includes(movieId)
          ? {
              ...series,
              refMovies: series.refMovies.filter(item => item !== movieId),
            }
          : {
              ...series,
              refMovies: series.refMovies.concat(movieId),
            };
        setSeries(tempSeries);
        createSeries(tempSeries);
        console.log('Done');
      }}>
      <Text style={styles.text.default}>{series?.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    // flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: BLOCK_WIDTH,
    height: 64,
    marginTop: 16,
    marginHorizontal: 8,
    borderWidth: 2,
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
  },
});

export default GoSeriesBlock;
