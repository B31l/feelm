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
    // borderRadius: 8,
    borderWidth: 2,
    borderColor: 'white',
    // backgroundColor: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    paddingVertical: 0,
    paddingHorizontal: 16,
  },
});

export default React.forwardRef(SignInput);
