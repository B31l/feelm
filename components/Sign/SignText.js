import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

function SignText({text}) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    width: '100%',
    height: 48,
    marginBottom: 16,
    paddingVertical: 0,
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD63F',
  },
});

export default SignText;
