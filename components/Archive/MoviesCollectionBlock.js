import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useUserContext} from '../../contexts/UserContext';
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Modal from 'react-native-modal';
import firestore from '@react-native-firebase/firestore';

/* firestore 의 users 의 collection */
const usersCollection = firestore().collection('users');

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

const WINDOW_WIDTH = Math.round(Dimensions.get('window').width);
const CONTAINER_WIDTH = (WINDOW_WIDTH - 48) / 3;
const CONTAINER_HEIGHT = CONTAINER_WIDTH / 1.5;

function MoviesCollectionBlock({seriesName, sectionName, iconName}) {
  const navigation = useNavigation();
  const {user, setUser} = useUserContext();

  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const renderItem = ({item}) => {
    return (
      <Pressable
        style={styles.render.block}
        onPress={() => {
          setModalVisible(!isModalVisible);
          navigation.push('MovieInfo', {movieId: item.movieId});
        }}>
        <Image
          style={styles.render.image}
          source={{uri: item.moviePosterImg}}
        />
        <View style={styles.render.movieTitleWrapper}>
          <Text style={styles.text.movieTitle}>{item.movieTitle}</Text>
        </View>
        <Pressable
          style={styles.icon.delete}
          onPress={() => {
            const tempUser = {
              ...user,
              [sectionName]: user[sectionName].filter(
                i => i.movieId !== item.movieId,
              ),
            };
            setUser(tempUser);
            createUser(tempUser);
          }}>
          <Icon name="delete" size={24} color="#c0c0c0" />
        </Pressable>
      </Pressable>
    );
  };

  return (
    <Pressable style={styles.container} onPress={toggleModal}>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          height: 64,
        }}>
        {iconName && <Icon name={iconName} size={36} color="black" />}
        <Text style={styles.text.default}>{seriesName}</Text>
      </View>

      <Modal isVisible={isModalVisible}>
        <View style={styles.modal}>
          <View style={styles.seriesTitleWrapper}>
            <Text style={styles.text.seriesTitle}>{seriesName}</Text>
          </View>
          <Pressable style={styles.icon.close} onPress={toggleModal}>
            <Icon name="close" size={24} color="black" />
          </Pressable>
          <FlatList data={user?.[sectionName]} renderItem={renderItem} />
        </View>
      </Modal>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: CONTAINER_WIDTH,
    height: CONTAINER_HEIGHT,
    marginTop: 8,
    marginRight: 8,
    padding: 8,
    borderWidth: 2,
    borderRadius: 4,
    borderColor: 'black',
  },

  modal: {
    width: '100%',
    height: '100%',
    backgroundColor: '#fafafa',
    borderRadius: 8,
  },
  seriesTitleWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 32,
    marginTop: 16,
    marginBottom: 8,
  },

  render: {
    block: {flexDirection: 'row', height: 64, marginTop: 8},
    image: {
      width: 64,
      height: 64,
      borderWidth: 1,
      borderColor: '#c0c0c0',
    },
    movieTitleWrapper: {
      flexDirection: 'row',
      flex: 1,
      alignItems: 'center',
      marginLeft: 8,
    },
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

export default MoviesCollectionBlock;
