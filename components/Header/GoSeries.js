import React, {useState, useEffect} from 'react';
import {StyleSheet, Pressable, FlatList, View, Text} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Modal from 'react-native-modal';
import {useUserContext} from '../../contexts/UserContext';
import firestore from '@react-native-firebase/firestore';
import GoSeriesBlock from './GoSeriesBlock';

/* firestore 의 users 의 collection */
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

function GoSeries({movieId}) {
  const {user, setUser} = useUserContext();
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const renderItem = ({item}) => {
    return <GoSeriesBlock movieId={movieId} seriesId={item} />;
  };

  return (
    <>
      <Pressable style={styles.container} onPress={toggleModal}>
        <Icon name="add" size={20} color="white" />
      </Pressable>

      <Modal isVisible={isModalVisible}>
        <View style={styles.modal}>
          <View style={styles.modalTitleWrapper}>
            <Text style={styles.text.modalTitle}>내 시리즈에 추가</Text>
          </View>
          <Pressable style={styles.icon.close} onPress={toggleModal}>
            <Icon name="close" size={24} color="black" />
          </Pressable>
          <FlatList
            data={user?.refSeriesCreated}
            renderItem={renderItem}
            numColumns={2}
          />
        </View>
      </Modal>
    </>
  );
}

GoSeries.defaultProps = {
  color: 'white',
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: 48,
    right: 48,
    zIndex: 1,
    width: 32,
    height: 32,
    borderRadius: 24,
  },

  modal: {
    width: '100%',
    height: '100%',
    backgroundColor: '#fafafa',
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  modalTitleWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 32,
    marginTop: 16,
    marginBottom: 8,
  },

  text: {
    modalTitle: {
      fontSize: 20,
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
  },
});

export default GoSeries;
