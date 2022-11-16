import React from 'react';
import {StyleSheet, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

/** 비밀번호 보이게-안보이게 하는 데 사용함 */
function SecurityButton({security, onPress}) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Icon
        name={security ? 'visibility-off' : 'visibility'}
        size={24}
        color="#999"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 1,
    top: 192,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    width: 48,
    height: 48,
  },
});
export default SecurityButton;
