import React, {useState} from 'react';
import {StyleSheet, Keyboard, View, Text, Image, Alert} from 'react-native';
import SignForm from '../../components/Sign/SignForm';
import SignButton from '../../components/Sign/SignButton';
import GoBack from '../../components/Button/GoBack';
import {signIn, signUp} from '../lib/auth';
// import {getUser} from '../lib/users';
import {useUserContext} from '../../contexts/UserContext';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

/* firestore 의 users 의 collection */
const usersCollection = firestore().collection('users');

/** set user data */
function createUser({id, name, profileImageURL}) {
  return usersCollection.doc(id).set({
    id,
    name,
    profileImageURL,
  });
}

/** get user data (by id) */
async function getUser(id) {
  const doc = await usersCollection.doc(id).get();
  return doc.data();
}

/** 로그인 or 회원가입 화면 */
function SignScreen({navigation, route}) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState();
  const {setUser} = useUserContext();
  const onChangeText = name => value => {
    setForm({...form, [name]: value});
  };

  const onSubmit = async () => {
    const messages = {
      'auth/email-already-in-use': '이미 가입된 이메일입니다.',
      'auth/wrong-password': '잘못된 비밀번호입니다.',
      'auth/user-not-found': '존재하지 않는 계정입니다.',
      'auth/invalid-email': '유효하지 않은 이메일 주소입니다.',
      'auth/weak-password': '비밀번호가 너무 짧습니다.',
    };
    Keyboard.dismiss();
    const {email, password, confirmPassword} = form;
    if (!email) {
      const message = '이메일을 입력해주세요';
      Alert.alert('실패', message);
      return;
    }
    if (step === 0) {
      /* [0] 시작 화면에서 이메일 입력 후 onSubmit 호출 */
      setLoading(true);
      try {
        const {user} = await auth().signInWithEmailAndPassword(
          email,
          'tempPassword',
        );
        setStep(1); // 이동 -> 회원가입
      } catch (e) {
        switch (e.code) {
          case 'auth/invalid-email':
            Alert.alert('실패', '유효하지 않은 이메일 주소입니다.');
            break;
          case 'auth/email-already-in-use':
          case 'auth/wrong-password':
            setStep(1);
            break;
          case 'auth/user-not-found':
            setStep(2);
            break;
          default:
            Alert.alert('실패', '알 수 없는 오류');
            break;
        }
      } finally {
        setLoading(false);
      }
    } else if (step === 1) {
      /* [1] 로그인 화면에서 비밀번호 입력 후 onSubmit 호출 */
      setLoading(true);
      try {
        const {user} = await auth().signInWithEmailAndPassword(
          email,
          password, //
        );
        const profile = await getUser(user.uid);
        if (!profile) {
          createUser({
            id: user.uid,
            name: user.metadata.creationTime,
            profileImageURL: null,
          });
        }
        setUser(profile);
        navigation.navigate('MainTab');
      } catch (e) {
        const message = messages[e.code] || '로그인 실패';
        Alert.alert('실패', message);
      } finally {
        setLoading(false);
      }
    } else if (step === 2) {
      /* [2] 회원가입 화면에서 비밀번호 및 비밀번호 확인 입력 후 onSubmit 호출 */
      if (password !== confirmPassword) {
        Alert.alert('실패', '비밀번호가 일치하지 않습니다.');
        return;
      }
      setLoading(true);
      try {
        const {user} = await auth().createUserWithEmailAndPassword(
          email,
          password, //
        );
        Alert.alert('성공', '회원가입 성공');
        // const profile = await getUser(user.uid);
        // console.log(profile);
        navigation.navigate('MainTab');
      } catch (e) {
        const message = messages[e.code] || '회원가입 실패';
        Alert.alert('실패', message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <View style={styles.imageWrapper}>
          <Image
            style={styles.image}
            source={{
              uri: 'https://cdn.icon-icons.com/icons2/1933/PNG/512/iconfinder-video-film-camera-movie-photography-4593167_122280.png',
            }}
          />
        </View>
        <Text style={styles.title}>Feelm</Text>
        <Text style={styles.text}>
          {step === 0
            ? '이메일 주소를 입력해 시작하기'
            : step === 1
            ? '로그인'
            : '회원가입'}
        </Text>
        <SignForm
          form={form}
          step={step}
          onSubmit={onSubmit}
          onChangeText={onChangeText}
        />
        <SignButton
          loading={loading} //
          step={step}
          onSubmit={onSubmit}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 16,
    backgroundColor: 'black',
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    height: 448,
    paddingTop: 80,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 16,
  },
  text: {
    fontSize: 16,
    color: '#999',
    marginBottom: 16,
  },
  imageWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
    borderRadius: 64,
    backgroundColor: 'white',
  },
  image: {
    width: '75%',
    height: '75%',
  },
  form: {
    width: '100%',
  },
});

export default SignScreen;
