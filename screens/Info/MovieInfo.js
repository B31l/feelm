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
import Icon from 'react-native-vector-icons/MaterialIcons';
import GoBack from '../../components/Button/GoBack';
import GoSearch from '../../components/Button/GoSearch';
import MyTabBacground from '../../components/Section/MyTabBackground';
import BlockTitle from '../../components/Archive/BlockTitle';

function MovieInfo({route}) {
  const navigation = useNavigation();
  const [foo, setFoo] = useState(route.params.movieId);
  const [data, setData] = useState();

  useEffect(() => {
    axios
      .get(`http://43.201.129.179:8080/movies/${foo}`)
      .then(response => response.data)
      .then(response => setData(response));
  }, [foo]);

  /* Array 정렬 알고리즘 */

  /* 출연진 Render */
  const renderItem = ({item}) => {
    return (
      <Pressable
        style={styles.person}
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
      <GoSearch />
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
                {/* <Text style={styles.text.white}>
                  {data?.movieDto.movieReleaseDate.split('-')[0]}년,{' '}
                  {data?.movieDto.genreList.slice(0, -1).split('|').join(' / ')}
                </Text> */}
                <Text style={styles.text.title}>
                  {data?.movieDto.movieTitle}
                </Text>
              </View>

              <View style={styles.informationBottom}>
                <View style={styles.informationBottomSection}>
                  <Pressable style={styles.iconWrapper}>
                    <Icon name="favorite" color="black" size={36} />
                    <Text style={[styles.text.black, styles.text.small]}>
                      좋아요
                    </Text>
                  </Pressable>
                </View>
                <View style={styles.informationBottomSection}>
                  <Pressable style={styles.iconWrapper}>
                    <Icon name="bookmark" color="black" size={36} />
                    <Text style={[styles.text.black, styles.text.small]}>
                      볼래요
                    </Text>
                  </Pressable>
                </View>
                <View style={styles.informationBottomSection}>
                  <Pressable style={styles.iconWrapper}>
                    <Icon name="visibility" color="black" size={36} />
                    <Text style={[styles.text.black, styles.text.small]}>
                      봤어요
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.section}>
          <BlockTitle left="줄거리" />
          <Text style={[styles.text.black, styles.text.small]}>
            {data?.movieDto.overview}
          </Text>
          <BlockTitle left="출연진" />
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
  personImage: {
    width: 80,
    height: 80,
    borderWidth: 1,
    borderColor: '#c0c0c0',
  },
  person: {
    width: 80,
    marginHorizontal: 4,
  },
  informationWrapper: {
    widgh: '100%',
    flexDirection: 'row',
    height: 180,
    marginTop: -90,
  },
  information: {
    justifyContent: 'space-between',
    flex: 1,
    height: 180,
    marginLeft: 16,
  },
  informationTop: {
    justifyContent: 'flex-end',
    paddingBottom: 8,
    height: 80,
  },
  informationBottom: {
    flexDirection: 'row',
    widgh: '100%',
    height: 80,
    marginRight: 16,
    borderRadius: 8,
    backgroundColor: '#c0c0c0',
  },
  informationBottomSection: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '33%',
    paddingHorizontal: 8,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
  },

  section: {
    width: '100%',
    flex: 1,
    paddingHorizontal: 16,
    marginBottom: 16,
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
      fontSize: 24,
      fontWeight: 'bold',
      color: 'white',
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

export default MovieInfo;
