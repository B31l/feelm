import React from 'react';
import {StyleSheet, TextInput} from 'react-native';

function SignInput({...rest}, ref) {
  return (
    <TextInput
      style={styles.container} //
      placeholderTextColor="#999"
      ref={ref}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 48,
    marginBottom: 16,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: '#ff7f00',
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
});

export default React.forwardRef(SignInput);
