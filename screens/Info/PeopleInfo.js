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
import GoBack from '../../components/Button/GoBack';
import GoSearch from '../../components/Button/GoSearch';
import BlockTitle from '../../components/Archive/BlockTitle';

function PeopleInfo({route}) {
  const windowWidth = Math.round(Dimensions.get('window').width);
  const imageWidth = (windowWidth - 24) / 4;
  const imageHeight = imageWidth * 1.5;

  const navigation = useNavigation();
  const [foo, setFoo] = useState(route.params.peopleId);
  const [data, setData] = useState();

  useEffect(() => {
    axios
      .get(`http://43.201.129.179:8080/people/${foo}`)
      .then(response => response.data)
      .then(response => setData(response));
  }, [foo]);

  /* Array 정렬 알고리즘 */
  data?.movieSearchDtoList.sort((a, b) => {
    if (a.movieId > b.movieId) {
      return 1;
    }
    if (a.movieId < b.movieId) {
      return -1;
    }
    return 0;
  });

  /* 필모그래피 Render */
  const renderItem = ({item}) => {
    return (
      <Pressable
        style={{...styles.person, width: imageWidth}}
        onPress={() => {
          navigation.push('MovieInfo', {movieId: item.movieId});
        }}>
        <Image
          style={{
            ...styles.personImage,
            width: imageWidth,
            height: imageHeight,
          }}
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
      <GoSearch />
      {/* <ScrollView> */}
      <View style={styles.container}>
        <View style={styles.section}>
          <View style={styles.imageWrapper}>
            <Image
              style={styles.moviePosterImg}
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
  moviePosterImg: {
    resizeMode: 'cover',
    width: 160,
    height: 160,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: '#c0c0c0',
  },
  personImage: {
    borderWidth: 1,
    borderColor: '#c0c0c0',
  },
  person: {
    marginHorizontal: 4,
  },
  informationWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    widgh: '100%',
    height: 80,
    marginTop: -60,
  },
  information: {
    alignItems: 'center',
    height: 64,
  },
  informationTop: {
    justifyContent: 'flex-end',
    paddingBottom: 8,
    height: 80,
  },

  section: {
    width: '100%',
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#fafafa',
  },
  sectionTab: {
    flexDirection: 'row',
    width: '100%',
    height: 32,
    marginBottom: 8,
  },
  sectionTabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '33%',
    borderBottomWidth: 1,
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
  block: {
    marginBottom: 16,
    marginHorizontal: 16,
    paddingHorizontal: 8,
  },
  sep: {
    height: 1,
    marginTop: 16,
    backgroundColor: '#c0c0c0',
  },
});

export default PeopleInfo;
