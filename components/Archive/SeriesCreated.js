import React, {useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Modal from 'react-native-modal';
import {useUserContext} from '../../contexts/UserContext';
import firestore from '@react-native-firebase/firestore';
import SeriesCreatedBlock from './SeriesCreatedBlock';
import BlockTitle from './BlockTitle';

/* firestore의 collection */
const usersCollection = firestore().collection('users');
const seriesCollection = firestore().collection('series');

/** create user data (by id, name) */
const createUser = ({
  id,
  name,
  refMoviesLike,
  refMoviesPlan,
  refMoviesDone,
  refSeriesLike,
  refSeriesCreated,
}) => {
  usersCollection.doc(id).set({
    id,
    name,
    refMoviesLike,
    refMoviesPlan,
    refMoviesDone,
    refSeriesLike,
    refSeriesCreated,
  });
};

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

function SeriesCreated() {
  const {user, setUser} = useUserContext();
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const [text, onChangeText] = useState('');
  const renderItem = ({item}) => {
    return <SeriesCreatedBlock seriesId={item} />;
  };

  return (
    <View style={styles.container}>
      <BlockTitle
        left={`내 시리즈 (${user.refSeriesCreated.length})`}
        right="시리즈 추가"
        icon="add"
        onPress={() => setModalVisible(!isModalVisible)}
      />
      <FlatList
        style={{marginHorizontal: -4}}
        data={user.refSeriesCreated}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
      />

      <Modal isVisible={isModalVisible}>
        <View style={styles.modal}>
          <View style={styles.seriesTitleWrapper}>
            <Text style={styles.text.seriesTitle}>시리즈 생성</Text>
          </View>
          <Pressable style={styles.icon.close} onPress={toggleModal}>
            <Icon name="close" size={24} color="black" />
          </Pressable>
          <View
            style={{
              justifyContent: 'center',
              height: 160,
            }}>
            <TextInput
              style={styles.textInput}
              placeholder="시리즈 이름을 입력하세요. (2~8자)"
              value={text}
              onChangeText={onChangeText}
            />
            <Pressable
              style={styles.pressable}
              onPress={() => {
                const today = new Date().getTime();
                const form = {
                  id: `${user.id}-${today}`,
                  name: text,
                  creator: user.name,
                  like: 0,
                  refMovies: [],
                  score: 0,
                };
                if (text.length < 2) {
                  Alert.alert('실패', '너무 짧은 이름');
                  return;
                }
                if (text.length > 8) {
                  Alert.alert('실패', '너무 긴 이름');
                  return;
                }
                createSeries(form);
                const tempUser = {
                  ...user,
                  refSeriesCreated: user.refSeriesCreated.concat(form.id),
                };
                setUser(tempUser);
                createUser(tempUser);
                onChangeText('');
                setModalVisible(!isModalVisible);
              }}>
              <Text style={styles.text.default}>확인</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  section: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#fafafa',
  },
  ImageBackground: {
    width: '100%',
    height: '100%',
  },
  block: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    marginBottom: 16,
    marginHorizontal: 16,
    backgroundColor: '#222',
    borderRadius: 8,
    elevation: 5,
  },
  series: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 64,
    marginTop: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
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
    seriesTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: 'black',
    },
    movieTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: 'black',
    },
  },
  titleWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 32,
    marginTop: 16,
    marginBottom: 8,
  },

  modal: {
    width: '100%',
    height: 240,
    // justifyContent: 'center',
    backgroundColor: '#fafafa',
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  seriesTitleWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 32,
    marginTop: 16,
    marginBottom: 8,
  },
  close: {
    position: 'absolute',
    top: 16,
    right: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
  },
  textInput: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 48,
    borderWidth: 2,
    borderRadius: 4,
    borderColor: '#ff7f00',
    marginBottom: 8,
    paddingHorizontal: 16,
  },

  pressable: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderWidth: 2,
    borderRadius: 4,
    borderColor: '#ff7f00',
    backgroundColor: '#ff7f00',
  },

  icon: {
    close: {
      position: 'absolute',
      top: 16,
      right: 8,
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
    },
    delete: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      marginRight: 8,
      zIndex: 444,
    },
  },
});

export default SeriesCreated;
