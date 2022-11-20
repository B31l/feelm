import React, {useState} from 'react';
import {StyleSheet, View, Text, Pressable} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useUserContext} from '../../contexts/UserContext';

import SignInput from '../../components/Sign/SignInput';
import SignButton from '../../components/Sign/SignButton';
import firestore from '@react-native-firebase/firestore';

/* firestore 의 users 의 collection */
const usersCollection = firestore().collection('users');

/** create user data (by id, name) */
function createUser({id, name}) {
  return usersCollection.doc(id).set({
    id,
    name,
  });
}

function WelcomeScreen() {
  const navigation = useNavigation();
  const {setUser} = useUserContext();
  const {params} = useRoute();
  const {uid} = params || {};
  const [name, setName] = useState('');
  const onSubmit = () => {
    const user = {
      id: uid,
      name,
    };
    createUser(user);
    setUser(user);
    // navigation.navigate('MainTab');
  };
  const onSkip = () => {
    const user = {
      id: uid,
      name: `User${uid.slice(0, 8)}`,
    };
    createUser(user);
    setUser(user);
    // navigation.navigate('MainTab');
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
    backgroundColor: '#151515',
  },
  title: {
    fontSize: 64,
    fontWeight: 'bold',
    color: 'white',
  },
  description: {
    fontSize: 14,
    color: 'white',
    marginBottom: 16,
  },
  skipWrapper: {
    alignItems: 'center',
    width: '100%',
  },
  skip: {
    fontSize: 14,
    color: '#ccc',
  },
});
export default WelcomeScreen;
