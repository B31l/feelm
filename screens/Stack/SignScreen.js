import React, {useState} from 'react';
import {StyleSheet, Keyboard, View, Text, Alert, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import SignForm from '../../components/Sign/SignForm';
import SignButton from '../../components/Sign/SignButton';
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
      if (!password) {
        const message = '비밀번호를 입력해주세요';
        Alert.alert('실패', message);
        return;
      }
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
      if (!password) {
        const message = '비밀번호를 입력해주세요';
        Alert.alert('실패', message);
        return;
      }
      if (!confirmPassword) {
        const message = '비밀번호 확인을 입력해주세요';
        Alert.alert('실패', message);
        return;
      }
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

        // if (!profile) {
        //   navigation.navigate('Welcome', {uid: user.uid});
        // } else {
        //   setUser(profile);
        // }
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
      <View style={styles.block}>
        <View style={styles.titleWrapper}>
          <Text style={styles.title}>Feelm</Text>
        </View>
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
        {step !== 0 && (
          <Pressable
            onPress={() => {
              setStep(0);
              return;
            }}
            style={{flexDirection: 'row', alignItems: 'center', width: '100%'}}>
            <Icon name="arrow-back" color="#ccc" size={16} />
            <Text style={{fontSize: 14, color: '#ccc', marginLeft: 4}}>
              대신 다른 이메일 주소 사용
            </Text>
          </Pressable>
        )}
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
    paddingHorizontal: 32,
    backgroundColor: '#151515',
  },
  block: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    height: 424,
    paddingTop: 80,
  },
  titleWrapper: {
    alignItems: 'center',
    width: '100%',
    height: 96,
    marginBottom: 16,
  },
  title: {
    fontSize: 80,
    fontWeight: 'bold',
    color: 'white',
  },
  menuWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: 32,
    marginVertical: 8,
  },
  text: {
    fontSize: 16,
    color: 'white',
    marginLeft: 16,
  },
  form: {
    width: '100%',
  },
  progress: {
    height: 40,
    marginTop: 16,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'white',
  },
});

export default SignScreen;
