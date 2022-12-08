import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {useNavigation} from '@react-navigation/native';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Image,
  FlatList,
  Pressable,
} from 'react-native';
import GoBack from '../../components/Header/GoBack';

const WIDTH = 64;
const HEIGHT = 64;
const BORDER_RADIUS = 8;

function SearchScreen() {
  const [text, setText] = useState(''); // 검색 입력
  const [list, setList] = useState([]); // 검색 결과
  const navigation = useNavigation();

  useEffect(() => {
    if (text.trim() === '') {
      setList([]);
      return;
    }
    axios
      .get(`http://13.124.203.221:8080/search/${text}`)
      .then(response => response.request._response)
      .then(response => JSON.parse(response))
      .then(response => response.movieSearchDto.content)
      .then(response => setList(response));
  }, [text]);

  const renderItem = ({item}) => {
    return (
      <Pressable
        style={styles.movieUlWrapper}
        onPress={() => navigation.push('MovieInfo', {movieId: item.movieId})}>
        <View style={styles.movieUl}>
          <Image style={styles.movieLi} source={{uri: item.moviePosterImg}} />
        </View>
        <View style={{width: '100%'}}>
          <Text style={{fontSize: 16, color: 'black', fontWeight: 'bold'}}>
            {item.movieTitle}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <>
      <View style={styles.textInputWrapper}>
        <TextInput
          style={styles.textInput}
          onChangeText={foo => {
            setText(foo);
          }}
          placeholder="제목으로 영화 검색"
          placeholderTextColor={'black'}
        />
      </View>
      <GoBack color="black" />
      <View style={styles.container}>
        {list.length === 0 ? (
          <>
            <Image
              style={styles.image}
              source={{
                uri: 'https://cdn.icon-icons.com/icons2/3692/PNG/512/emoji_cat_icon_229589.png',
              }}
            />
            <Text style={{color: '#333'}}>검색 결과가 없습니다.</Text>
          </>
        ) : (
          <FlatList
            data={list}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  textInputWrapper: {
    position: 'absolute',
    zIndex: 1,
    top: 48,
    width: '100%',
    height: 32,
    paddingLeft: 48,
    paddingRight: 16,
  },
  textInput: {
    width: '100%',
    height: 32,
    paddingVertical: 0,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: '#ddd',
    color: 'black',
  },

  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingTop: 96,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  image: {
    opacity: 0.5,
    width: 64,
    height: 64,
    marginBottom: 8,
  },

  movieUlWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: HEIGHT + 8,
  },
  movieUl: {
    width: WIDTH,
    height: HEIGHT,
    marginRight: 16,
    borderRadius: BORDER_RADIUS,
  },
  movieLi: {
    width: '100%',
    height: '100%',
    borderRadius: BORDER_RADIUS,
  },
});

export default SearchScreen;
