import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Dimensions,
  View,
  Text,
  Image,
  Pressable,
  FlatList,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ScreenHeader from '../../components/Header/ScreenHeader';
import GoSearch from '../../components/Header/GoSearch';
import firestore from '@react-native-firebase/firestore';

const seriesCollection = firestore().collection('series');
const WINDOW_WIDTH = Math.round(Dimensions.get('window').width);
const BLOCK_WIDTH = (WINDOW_WIDTH - 40) / 2;
const BLOCK_HEIGHT = BLOCK_WIDTH * 1.5;

function SeriesTab() {
  const navigation = useNavigation();
  const [data, setData] = useState([]);

  useEffect(() => {
    const effect = async () => {
      const snapshot = await seriesCollection.get();
      const document = [];
      snapshot.forEach(doc => {
        if (doc.data().refMovies.length !== 0) {
          // 빈 시리즈 x
          document.push(doc.data());
        }
      });
      document.sort((a, b) => b.score - a.score); // 정렬
      setData(document);
    };
    effect();
  }, []);

  const renderItem = ({item}) => {
    return (
      <Pressable
        style={styles.block}
        onPress={() => navigation.push('SeriesInfo', {seriesId: item?.id})}>
        <View style={styles.information}>
          <Text style={styles.text.name}>{item.name}</Text>
          <Text style={styles.text.length}>
            {item.refMovies.length} 건의 작품
          </Text>
        </View>
        <Image
          style={styles.image}
          source={{uri: item.refMovies[0].moviePosterImg}}
        />
      </Pressable>
    );
  };

  return (
    <>
      <ScreenHeader title="시리즈" />
      <GoSearch />
      <View style={styles.container}>
        <FlatList
          data={data}
          renderItem={renderItem}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          initialNumToRender={4} // 초기 렌더링
          maxToRenderPerBatch={4} // 스크롤 렌더링
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 96,
    paddingHorizontal: 12,
    backgroundColor: '#fafafa',
  },

  block: {
    width: BLOCK_WIDTH,
    height: BLOCK_HEIGHT,
    marginBottom: 8,
    marginHorizontal: 4,

    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#c0c0c0',
  },

  information: {
    position: 'absolute',
    bottom: 8,
    zIndex: 1,
    // alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 64,
    backgroundColor: 'black',
    opacity: 0.75,
    paddingHorizontal: 16,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  text: {
    name: {
      fontSize: 20,
      fontWeight: 'bold',
      color: 'white',
    },
    length: {
      fontSize: 14,
      color: '#ccc',
    },
  },
});

export default SeriesTab;
