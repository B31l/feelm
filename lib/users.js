import firestore from '@react-native-firebase/firestore';

/* firestore 의 users 의 collection */
export const usersCollection = firestore().collection('users');

/** set user data */
export function createUser({id, name, profileImageURL}) {
  return usersCollection.doc(id).set({
    id,
    name,
    profileImageURL,
  });
}

/** get user data (by id) */
export async function getUser(id) {
  const doc = await usersCollection.doc(id).get();
  return doc.data();
}
