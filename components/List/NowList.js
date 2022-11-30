import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  FlatList,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import axios from 'axios';
import {useNavigation} from '@react-navigation/native';

const WINDOW_WIDTH = Math.round(Dimensions.get('window').width);

function NowList() {
  const navigation = useNavigation();

  const [data, setData] = useState([]); // 상영 데이터

  useEffect(() => {
    axios
      .get('http://43.201.129.179:8080/nowplaying')
      .then(response => response.request._response)
      .then(response => JSON.parse(response))
      .then(response => response.NowPlayingMovie)
      .then(response => setData(response));
  }, []);

  data.sort((a, b) => {
    if (a.moviePopularity > b.moviePopularity) {
      return 1;
    }
    if (a.moviePopularity < b.moviePopularity) {
      return -1;
    }
    return 0;
  });

  const renderItem = ({item}) => {
    return (
      <TouchableOpacity
        style={styles.block}
        onPress={() =>
          navigation.navigate('MovieInfo', {movieId: item.movieId})
        }>
        <Image
          style={styles.moviePosterImg}
          source={{uri: item.moviePosterImg}}
        />
        <View style={styles.textWrapper}>
          <Text style={styles.text.movieTitle}>{item.movieTitle}</Text>
          <Text style={styles.text.default}>{item.movieReleaseDate}</Text>
          <Text style={styles.text.default}>
            {item.genreList.slice(0, -1).split('|').join(' / ')}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <View style={styles.container}>
        <FlatList
          data={data}
          renderItem={renderItem}
          decelerationRate="fast"
          snapToAlignment="start"
          pagingEnabled
          horizontal
          showsHorizontalScrollIndicator={false}
          automaticallyAdjustContentInsets={false}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 480,
    flex: 1,
    backgroundColor: '#fafafa',
  },
  block: {
    alignItems: 'center',
    justifyContent: 'center',
    width: WINDOW_WIDTH,
  },
  moviePosterImg: {
    width: 240,
    height: 360,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: '#c0c0c0',
  },
  textWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 72,
    marginTop: 8,
  },
  text: {
    default: {
      color: 'black',
      fontSize: 16,
    },
    movieTitle: {
      color: 'black',
      fontSize: 24,
      fontWeight: 'bold',
    },
  },
});

export default NowList;
