import React, {useState} from 'react';
import {StyleSheet, Keyboard, View, Text, Alert, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import SignForm from '../../components/Sign/SignForm';
import SignButton from '../../components/Sign/SignButton';
import Loading from '../../components/Sign/Loading';
import {useUserContext} from '../../contexts/UserContext';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

/* firestore 의 users 의 collection */
const usersCollection = firestore().collection('users');

/** get user data (by id) */
async function getUser(id) {
  const doc = await usersCollection.doc(id).get();
  return doc.data();
}

/** 로그인 or 회원가입 화면 */
function SignScreen({navigation, route}) {
  const [foo, setFoo] = useState(true);
  setTimeout(() => setFoo(false), 1500);
  const {setUser} = useUserContext();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState();
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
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

    /* [예외 처리] 이메일이 없음 */
    if (!email) {
      const message = '이메일을 입력해주세요';
      Alert.alert('실패', message);
      return;
    }

    /* 이메일 입력 */
    if (step === 0) {
      setLoading(true);
      try {
        await auth().signInWithEmailAndPassword(email, '임시비밀번호'); // 입력한 이메일 주소로 가입된 계정이 있는지 확인
        // [주의] 사용자가 password를 '임시비밀번호'로 설정했을 경우, 다음 코드가 실행될 수 있음에 주의한다.
        // '임시비밀번호'는 설정할 수 없는 값으로 정해야 하며, 따라서 이에 대한 별도의 예외 처리가 필요하다.
        setStep(1);
      } catch (e) {
        switch (e.code) {
          /* [예외 처리] 이메일이 유효하지 않음 */
          case 'auth/invalid-email':
            Alert.alert('실패', '유효하지 않은 이메일 주소입니다.');
            break;
          /* [이동] 로그인  */
          case 'auth/email-already-in-use':
          case 'auth/wrong-password':
            setStep(1);
            break;
          /* [이동] 회원가입 */
          case 'auth/user-not-found':
            setStep(2);
            break;
          /* [예외 처리] 알 수 없는 오류 */
          default:
            Alert.alert('실패', '알 수 없는 오류');
            break;
        }
      } finally {
        setLoading(false);
      }
    } else if (step === 1) {
      /* 로그인: 비밀번호 입력 */
      /* [예외 처리] 비밀번호가 없음 */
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
          navigation.navigate('Welcome', {uid: user.uid});
        } else {
          setUser(profile);
        }
      } catch (e) {
        const message = messages[e.code] || '로그인 실패';
        Alert.alert('실패', message);
      } finally {
        setLoading(false);
      }
    } else if (step === 2) {
      /* 회원가입: 비밀번호 및 비밀번호 확인 입력 */
      /* [예외 처리] 비밀번호가 없음 */
      if (!password) {
        const message = '비밀번호를 입력해주세요';
        Alert.alert('실패', message);
        return;
      }
      /* [예외 처리] 비밀번호 확인이 없음 */
      if (!confirmPassword) {
        const message = '비밀번호 확인을 입력해주세요';
        Alert.alert('실패', message);
        return;
      }
      /* [예외 처리] 비밀번호가 일치하지 않음 */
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
        navigation.navigate('Welcome', {uid: user.uid});
      } catch (e) {
        const message = messages[e.code] || '회원가입 실패';
        Alert.alert('실패', message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.block}>
          <View style={styles.titleWrapper}>
            <Text style={styles.title}>
              {step === 0
                ? '이메일로 시작하기'
                : step === 1
                ? '로그인'
                : '회원가입'}
            </Text>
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
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                width: '100%',
              }}>
              <Icon name="arrow-back" color="#ccc" size={16} />
              <Text style={{fontSize: 14, color: '#ccc', marginLeft: 4}}>
                대신 다른 이메일 주소 사용
              </Text>
            </Pressable>
          )}
        </View>
      </View>
      {foo && <Loading />}
    </>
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
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '100%',
    height: 96,
    marginBottom: 16,
  },
  title: {
    fontSize: 40,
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
