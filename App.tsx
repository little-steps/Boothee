import React from 'react';
import {SafeAreaView, View, Platform} from 'react-native';
import Root from './src/navigation';
import {AppProvider} from './src/context/AppContext';

const Wrapper = Platform.OS === 'ios' ? SafeAreaView : View;

const App = () => {
  return (
    <AppProvider>
      <Wrapper style={{flex: 1, backgroundColor: '#FAF8F7'}}>
        <Root />
      </Wrapper>
    </AppProvider>
  );
};

export default App;
