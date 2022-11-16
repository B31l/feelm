import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  ActivityIndicator,
} from 'react-native';
// import {useNavigation} from '@react-navigation/native';

function SignButton({loading, step, onSubmit}) {
  const stepMap = {
    0: '확인',
    1: '로그인',
    2: '회원가입',
  };
  const text = stepMap[step];
  if (loading) {
    return (
      <View style={styles.spinnerWrapper}>
        <ActivityIndicator size={32} color="#FFD63F" />
      </View>
    );
  }

  return (
    <Pressable style={styles.container} onPress={onSubmit}>
      <Text style={styles.text}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 48,
    marginBottom: 8,
    // borderRadius: 8,
    borderColor: '#FFD63F',
    backgroundColor: '#FFD63F',
    color: 'white',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  spinnerWrapper: {
    position: 'absolute',
    zIndex: 1,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SignButton;
