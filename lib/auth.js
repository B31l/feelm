import auth from '@react-native-firebase/auth';

/** Firebase 로그인 */
export function signIn({email, password}) {
  return auth().signInWithEmailAndPassword(email, password);
}

/** Firebase 회원가입 */
export function signUp({email, password}) {
  return auth().createUserWithEmailAndPassword(email, password);
}

export function subscribeAuth(callback) {
  return auth().onAuthStateChanged(callback);
}

export function signOut() {
  return auth().signOut();
}
