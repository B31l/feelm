import React from 'react';
import {StyleSheet, View, Text, Image} from 'react-native';
import ImageModal from 'react-native-image-modal';
// 수정 완
// 행으로 프로필
const MyData = require('../../json/My.json');

function SummaryBlock() {
  return (
    <View style={styles.container}>
      <View style={styles.profileImageWrapper}>
        <ImageModal
          style={styles.profileImage}
          source={{uri: MyData.profileImageURL}}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 160,
    backgroundColor: '#ccc',
    borderRadius: 8,
    elevation: 5,
  },
  profileImageWrapper: {
    width: 100,
    height: 100,
    backgroundColor: 'white',
    borderRadius: 60,
    borderWidth: 1,
    borderColor: 'white',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 60,
  },
  profileNameWrapper: {
    width: 200,
    height: 80,
    paddingBottom: 24,
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  profileName: {
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default SummaryBlock;
