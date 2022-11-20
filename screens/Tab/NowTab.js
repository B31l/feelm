import React, {useEffect} from 'react';
import ScreenHeader from '../../components/Header/ScreenHeader';
import GoSearch from '../../components/Button/GoSearch';
import NewNow from '../../components/List/NewNow';
import SplashScreen from 'react-native-splash-screen';

function NowTab() {
  const now = [1, 2, 3, 4, 5];

  return (
    <>
      <ScreenHeader title="상영작" />
      <GoSearch />
      <NewNow propsRefer={now} />
    </>
  );
}

export default NowTab;
