import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {useNavigation} from '@react-navigation/native';
import {
  StyleSheet,
  FlatList,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import ScreenHeader from '../../components/Header/ScreenHeader';
import GoSearch from '../../components/Header/GoSearch';

const WINDOW_WIDTH = Math.round(Dimensions.get('window').width);

function NowTab() {
  const navigation = useNavigation();
  const [data, setData] = useState([]); // 상영 데이터
  useEffect(() => {
    axios
      .get('http://13.124.203.221:8080/nowplaying')
      .then(response => response.request._response)
      .then(response => JSON.parse(response))
      .then(response => response.NowPlayingMovie)
      .then(response => setData(response));
  }, []);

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
    <View style={styles.container}>
      <ScreenHeader title="상영작" />
      <GoSearch />
      <View style={styles.list}>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 96,
    backgroundColor: '#fafafa',
  },
  list: {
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

export default NowTab;
