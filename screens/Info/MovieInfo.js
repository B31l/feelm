import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {useNavigation} from '@react-navigation/native';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  FlatList,
} from 'react-native';
import GoBack from '../../components/Header/GoBack';
import GoSearch from '../../components/Header/GoSearch';
import GoSeries from '../../components/Header/GoSeries';
import MyTabBacground from '../../components/Info/MyTabBackground';
import MovieInfoRefBox from '../../components/Info/MovieInfoRefBox';
import BlockTitle from '../../components/Archive/BlockTitle';
import Icon from 'react-native-vector-icons/MaterialIcons';

function MovieInfo({route}) {
  const navigation = useNavigation();
  const [foo, setFoo] = useState(route.params.movieId);
  const [data, setData] = useState();
  const [isModalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    axios
      .get(`http://13.124.203.221:8080/movies/${foo}`)
      .then(response => response.data)
      .then(response => setData(response));
  }, [foo]);

  /* 영화인 Render */
  const renderItem = ({item}) => {
    return (
      <Pressable
        style={styles.block}
        onPress={() =>
          navigation.push('PeopleInfo', {peopleId: item.peopleId})
        }>
        <Image
          style={styles.personImage}
          source={{
            uri:
              item.peopleProfilePath ||
              'https://cdn.icon-icons.com/icons2/1539/PNG/512/3289576-individual-man-people-person_107097.png',
          }}
        />
        <Text
          style={[styles.text.black, styles.text.small, styles.text.bold]}
          numberOfLines={1}>
          {item.peopleName}
        </Text>
        <Text style={[styles.text.black, styles.text.small]}>
          {item.department}
        </Text>
      </Pressable>
    );
  };

  return (
    <>
      <GoBack />
      <GoSearch color="white" />
      <GoSeries
        movieId={data?.movieDto.movieId}
        movieTitle={data?.movieDto.movieTitle}
        moviePosterImg={data?.movieDto.moviePosterImg}
      />
      <ScrollView>
        <View style={styles.container}>
          <MyTabBacground
            imageURL={data?.movieDto.movieBackDropImg}
            height={240}
          />
          <View style={styles.informationWrapper}>
            <Image
              style={styles.moviePosterImg}
              source={{uri: data?.movieDto.moviePosterImg}}
            />
            <View style={styles.information}>
              <View style={styles.informationTop}>
                <Text style={styles.text.title}>
                  {data?.movieDto.movieTitle}
                </Text>
              </View>
              <MovieInfoRefBox
                movieId={data?.movieDto.movieId}
                movieTitle={data?.movieDto.movieTitle}
                moviePosterImg={data?.movieDto.moviePosterImg}
              />
            </View>
          </View>
        </View>
        <View style={styles.section}>
          <BlockTitle left="줄거리" />
          <Text style={[styles.text.black, styles.text.small]}>
            {data?.movieDto.overview}
          </Text>
          <BlockTitle left="영화인" />
          <FlatList
            style={{marginHorizontal: -20}}
            data={data?.peopleSearchDtoList}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
          <View style={styles.sep} />
          <BlockTitle left="상세 정보" />
          <Text style={[styles.text.black, styles.text.small]}>
            {(data?.movieDto.genreList &&
              data?.movieDto.genreList.slice(0, -1).split('|').join(' / ')) ||
              '장르 없음'}
          </Text>
          <Text style={[styles.text.black, styles.text.small]}>
            {data?.movieDto.movieReleaseDate}
          </Text>
          <Text style={[styles.text.black, styles.text.small]}>
            {(data?.movieDto.ottlist &&
              data?.movieDto.ottlist.slice(0, -1).split('|').join(' / ')) ||
              '연결된 OTT 서비스 없음'}
          </Text>
          <Text style={[styles.text.black, styles.text.small]}>
            좋아요 {data?.movieDto.likes}
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  moviePosterImg: {
    resizeMode: 'cover',
    width: 120,
    height: 180,
    marginLeft: 16,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: '#c0c0c0',
  },
  block: {
    width: 80,
    marginHorizontal: 4,
  },
  personImage: {
    width: 80,
    height: 80,
    borderWidth: 1,
    borderColor: '#c0c0c0',
  },

  informationWrapper: {
    widgh: '100%',
    alignItems: 'center',
    flexDirection: 'row',
    height: 180,
    marginTop: -90,
  },
  information: {
    justifyContent: 'space-between',
    flex: 1,
    height: 160,
    marginLeft: 16,
  },
  informationTop: {
    justifyContent: 'flex-end',
    paddingBottom: 8,
    height: 80,
  },

  section: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#fafafa',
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
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: 'white',
    },
  },
});

export default MovieInfo;
