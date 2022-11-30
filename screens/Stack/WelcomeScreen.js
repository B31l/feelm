import React, {useState} from 'react';
import {StyleSheet, View, Text, Pressable} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {useUserContext} from '../../contexts/UserContext';

import SignInput from '../../components/Sign/SignInput';
import SignButton from '../../components/Sign/SignButton';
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

function WelcomeScreen() {
  const {setUser} = useUserContext();
  const {params} = useRoute();
  const {uid} = params || {};
  const [name, setName] = useState('');
  const onSubmit = () => {
    const user = {
      id: uid,
      name,
      refMoviesLike: [],
      refMoviesPlan: [],
      refMoviesDone: [],
      refSeriesLike: [],
      refSeriesCreated: [],
    };
    createUser(user);
    setUser(user);
  };
  const onSkip = () => {
    const user = {
      id: uid,
      name: `User${uid.slice(0, 8)}`,
      refMoviesLike: [],
      refMoviesPlan: [],
      refMoviesDone: [],
      refSeriesLike: [],
      refSeriesCreated: [],
    };
    createUser(user);
    setUser(user);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>환영합니다!</Text>
      <Text style={styles.description}>닉네임을 설정하세요.</Text>
      <SignInput
        placeholder="닉네임 입력"
        value={name}
        onChangeText={setName}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
      />
      <SignButton onSubmit={onSubmit} />
      <Pressable style={styles.skipWrapper} onPress={onSkip}>
        <Text style={styles.skip}>건너뛰기</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 32,
    backgroundColor: '#fafafa',
  },
  title: {
    fontSize: 64,
    fontWeight: 'bold',
    color: 'black',
  },
  description: {
    fontSize: 14,
    color: 'black',
    marginBottom: 16,
  },
  skipWrapper: {
    alignItems: 'center',
    width: '100%',
  },
  skip: {
    fontSize: 14,
    color: '#999',
  },
});
export default WelcomeScreen;
