import React from 'react';
import {StyleSheet, View, Text, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

function BlockTitle({left, right, icon, onPress}) {
  return (
    <View style={styles.blockTitle}>
      <Text style={styles.left}>{left}</Text>
      <Pressable style={styles.rightWrapper} onPress={onPress}>
        <Text style={styles.right}>{right}</Text>
        {icon && <Icon name={icon} color="#777" size={24} />}
      </Pressable>
    </View>
  );
}

BlockTitle.defaultProps = {
  right: '',
  icon: '',
};

const styles = StyleSheet.create({
  blockTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 24,
    marginTop: 16,
    marginBottom: 8,
  },
  left: {
    color: 'black',
    fontWeight: 'bold',
  },
  rightWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    marginRight: 4,
    color: '#777',
  },
});
export default BlockTitle;
