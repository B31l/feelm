import React, {useState, useEffect} from 'react';
import {StyleSheet, Dimensions, Pressable, Text} from 'react-native';
import firestore from '@react-native-firebase/firestore';

const seriesCollection = firestore().collection('series');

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
const BLOCK_WIDTH = (WINDOW_WIDTH - 88) / 2;

function GoSeriesBlock({movieId, movieTitle, moviePosterImg, seriesId}) {
  const [series, setSeries] = useState();

  useEffect(() => {
    const effect = async () => {
      await seriesCollection
        .doc(seriesId)
        .get()
        .then(item => setSeries(item.data()));
    };
    effect();
  }, [seriesId]);

  const form = {
    movieId,
    movieTitle,
    moviePosterImg,
  };

  return (
    <Pressable
      style={{
        ...styles.container,
        backgroundColor: series?.refMovies.filter(
          item => item.movieId === movieId,
        ).length
          ? '#ff7f00'
          : '#fafafa',
      }}
      onPress={() => {
        const tempSeries = series?.refMovies.filter(
          item => item.movieId === movieId,
        ).length
          ? {
              ...series,
              refMovies: series.refMovies.filter(
                item => item.movieId !== movieId,
              ),
            }
          : {
              ...series,
              refMovies: series.refMovies.concat(form),
            };
        setSeries(tempSeries);
        createSeries(tempSeries);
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
