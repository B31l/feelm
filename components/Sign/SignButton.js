import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  ActivityIndicator,
} from 'react-native';

function SignButton({loading, step, onSubmit}) {
  const stepMap = {
    0: '확인',
    1: '로그인',
    2: '회원가입',
  };
  const text = stepMap[step];
  return (
    <>
      {loading ? (
        <View style={styles.spinnerWrapper}>
          <ActivityIndicator size={32} color="#ff7f00" />
        </View>
      ) : (
        <Pressable style={styles.container} onPress={onSubmit}>
          <Text style={styles.text}>{text}</Text>
        </Pressable>
      )}
    </>
  );
}

SignButton.defaultProps = {
  step: 0,
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 48,
    marginBottom: 8,
    borderColor: '#ff7f00',
    backgroundColor: '#ff7f00',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  spinnerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
  },
});

export default SignButton;
