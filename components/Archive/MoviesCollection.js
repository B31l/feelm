import React from 'react';
import {View} from 'react-native';
import BlockTitle from '../../components/Archive/BlockTitle';
import MoviesCollectionBlock from './MoviesCollectionBlock';

function MoviesCollection() {
  return (
    <>
      <BlockTitle left="영화" />
      <View style={{flexDirection: 'row'}}>
        <MoviesCollectionBlock
          seriesName="좋아요"
          sectionName="refMoviesLike"
          iconName="favorite"
        />
        <MoviesCollectionBlock
          seriesName="볼래요"
          sectionName="refMoviesPlan"
          iconName="bookmark"
        />
        <MoviesCollectionBlock
          seriesName="봤어요"
          sectionName="refMoviesDone"
          iconName="visibility"
        />
      </View>
    </>
  );
}

export default MoviesCollection;
