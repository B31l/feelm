import React, {useState, useEffect} from 'react';
import {StyleSheet, View, Text, TextInput, Image} from 'react-native';
import axios from 'axios';
import ScreenHeader from '../../components/Header/ScreenHeader';
import GoBack from '../../components/Button/GoBack';
import VerticalMovieListPre from '../../components/List/VerticalMovieListPre';

function SearchScreen() {
  const [text, setText] = useState(''); // 검색 입력
  const [list, setList] = useState([]); // 검색 결과
  useEffect(() => {
    if (text.trim() === '') {
      setList([]);
      return;
    }
    axios
      .get(`http://43.201.129.179:8080/search/${text}`)
      .then(response => response.request._response)
      .then(response => JSON.parse(response))
      .then(response => response.movieSearchDto.content)
      .then(response => {
        console.log(response);
        setList(response);
      });
  }, [text]);

  return (
    <>
      <ScreenHeader />
      <View style={styles.textInputWrapper}>
        <TextInput
          style={styles.textInput}
          onChangeText={foo => {
            setText(foo);
          }}
          placeholder="제목으로 영화 검색"
          placeholderTextColor={'#999'}
        />
      </View>

      <GoBack />
      <View style={styles.container}>
        <View style={{...styles.result, zIndex: list.length === 0 ? 0 : 1}}>
          <VerticalMovieListPre data={list} />
        </View>
        <View style={{...styles.noResult, opacity: list.length === 0 ? 1 : 0}}>
          <View style={styles.imageWrapper}>
            <Image
              style={styles.image}
              source={{
                uri: 'https://cdn.icon-icons.com/icons2/3692/PNG/512/emoji_cat_icon_229589.png',
              }}
            />
          </View>
          <Text style={{color: '#999'}}>검색 결과가 없습니다.</Text>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingBottom: 16,
    backgroundColor: '#151515',
  },
  result: {
    alignItems: 'center',
    marginTop: 16,
    flex: 1,
    backgroundColor: '#272727',
    marginHorizontal: 16,
    padding: 8,
    borderRadius: 8,
  },
  resultText: {
    width: '50%',
    marginVertical: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    color: 'black',
    textAlign: 'center',
  },
  noResult: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    marginTop: 80,
  },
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
    backgroundColor: 'black',
    color: 'white',
  },
  imageWrapper: {
    width: 64,
    height: 64,
    marginBottom: 8,
  },
  image: {
    opacity: 0.5,
    width: '100%',
    height: '100%',
  },
});

export default SearchScreen;
