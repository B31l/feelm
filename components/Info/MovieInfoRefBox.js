import React from 'react';
import {useUserContext} from '../../contexts/UserContext';
import {StyleSheet, View, Text, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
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

function MovieInfoRefBox({
  movieId,
  movieTitle,
  moviePosterImg,
  defaultColor,
  checkedColor,
}) {
  const {user, setUser} = useUserContext();
  const form = {
    movieId,
    movieTitle,
    moviePosterImg,
  };
  const onPress = sectionName => {
    const tempUser = user[sectionName].filter(item => item.movieId === movieId)
      .length
      ? // 있음 => 제거한다.
        {
          ...user,
          [sectionName]: user[sectionName].filter(
            item => item.movieId !== movieId,
          ),
        }
      : // 없음 => 추가한다.
        {
          ...user,
          [sectionName]: user[sectionName].concat(form),
        };
    setUser(tempUser);
    createUser(tempUser);
  };

  const isIncluded = (sectionName, isPrimary) => {
    const tempColor =
      Boolean(
        user[sectionName].filter(item => item.movieId === movieId).length,
      ) !== isPrimary
        ? defaultColor
        : checkedColor;
    return tempColor;
  };

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Pressable
          style={{
            ...styles.iconWrapper,
            backgroundColor: isIncluded('refMoviesLike', true),
          }}
          onPress={() => {
            onPress('refMoviesLike');
          }}>
          <Icon
            name="favorite"
            color={isIncluded('refMoviesLike', false)}
            size={36}
          />
          <Text
            style={{
              ...styles.text,
              color: isIncluded('refMoviesLike', false),
            }}>
            좋아요
          </Text>
        </Pressable>
      </View>
      <View style={styles.section}>
        <Pressable
          style={{
            ...styles.iconWrapper,
            backgroundColor: isIncluded('refMoviesPlan', true),
          }}
          onPress={() => {
            onPress('refMoviesPlan');
          }}>
          <Icon
            name="bookmark"
            color={isIncluded('refMoviesPlan', false)}
            size={36}
          />
          <Text
            style={{
              ...styles.text,
              color: isIncluded('refMoviesPlan', false),
            }}>
            볼래요
          </Text>
        </Pressable>
      </View>
      <View style={styles.section}>
        <Pressable
          style={{
            ...styles.iconWrapper,
            backgroundColor: isIncluded('refMoviesDone', true),
          }}
          onPress={() => {
            onPress('refMoviesDone');
          }}>
          <Icon
            name="visibility"
            color={isIncluded('refMoviesDone', false)}
            size={36}
          />
          <Text
            style={{
              ...styles.text,
              color: isIncluded('refMoviesDone', false),
            }}>
            봤어요
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

MovieInfoRefBox.defaultProps = {
  defaultColor: '#fafafa',
  checkedColor: '#151515',
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    widgh: '100%',
    height: 80,
    marginRight: 16,
    borderRadius: 8,
    paddingTop: 24,
    // backgroundColor: '#c0c0c0',
  },
  section: {
    alignItems: 'center',
    justifyContent: 'center',
    // widtn: 80,
    paddingRight: 8,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 72,
    height: 72,
    backgroundColor: '#fafafa',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#c0c0c0',
  },
  text: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'black',
  },
});

export default MovieInfoRefBox;
