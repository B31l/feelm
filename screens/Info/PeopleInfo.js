import React, {useState, useEffect} from 'react';
import axios from 'axios';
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
import GoBack from '../../components/Header/GoBack';
import GoSearch from '../../components/Header/GoSearch';
import BlockTitle from '../../components/Archive/BlockTitle';

const WINDOW_WIDTH = Math.round(Dimensions.get('window').width);
const IMAGE_WIDTH = (WINDOW_WIDTH - 24) / 4;
const IMAGE_HEIGHT = IMAGE_WIDTH * 1.5;

function PeopleInfo({route}) {
  const navigation = useNavigation();
  const [foo, setFoo] = useState(route.params.peopleId);
  const [data, setData] = useState();

  useEffect(() => {
    axios
      .get(`http://43.201.129.179:8080/people/${foo}`)
      .then(response => response.data)
      .then(response => setData(response));
  }, [foo]);

  /* 필모그래피 Render */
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
      <GoBack />
      <GoSearch color="white" />
      <View style={styles.container}>
        <View style={styles.section}>
          <View style={styles.imageWrapper}>
            <Image
              style={styles.peopleProfilePath}
              source={{
                uri:
                  data?.peopleDto.peopleProfilePath ||
                  'https://cdn.icon-icons.com/icons2/1539/PNG/512/3289576-individual-man-people-person_107097.png',
              }}
            />
          </View>
          <View style={styles.information}>
            <Text style={styles.text.title}>{data?.peopleDto.peopleName}</Text>
            <Text style={styles.text.black}>{data?.peopleDto.department}</Text>
          </View>
          <View style={styles.sep} />
          <BlockTitle left="필모그래피" />
          <FlatList
            style={{marginHorizontal: -20}}
            data={data?.movieSearchDtoList}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            numColumns={4}
          />
        </View>
      </View>
      {/* </ScrollView> */}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#151515',
    paddingTop: 160,
  },
  imageWrapper: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: 192,
    height: 192,
    marginTop: -80,
    backgroundColor: '#fafafa',
    borderRadius: 8,
  },
  peopleProfilePath: {
    resizeMode: 'cover',
    width: 160,
    height: 160,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: '#c0c0c0',
  },
  block: {
    width: IMAGE_WIDTH,
    marginHorizontal: 4,
  },
  moviePosterImage: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    borderWidth: 1,
    borderColor: '#c0c0c0',
  },

  information: {
    alignItems: 'center',
    height: 64,
  },

  section: {
    width: '100%',
    flex: 1,
    paddingHorizontal: 16,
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
      alignSelf: 'center',
      fontSize: 24,
      fontWeight: 'bold',
      color: 'black',
    },
  },
});

export default PeopleInfo;
