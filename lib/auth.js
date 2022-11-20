import auth from '@react-native-firebase/auth';

/** Firebase 로그인 */
export async function signIn({email, password}) {
  return await auth().signInWithEmailAndPassword(email, password);
}

/** Firebase 회원가입 */
export async function signUp({email, password}) {
  return await auth().createUserWithEmailAndPassword(email, password);
}

export function subscribeAuth(callback) {
  return auth().onAuthStateChanged(callback);
}

export function signOut() {
  return auth().signOut();
}
