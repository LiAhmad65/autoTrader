import React from 'react';
import { LogBox } from 'react-native';
import Routes from './src/navigation/Routes';


LogBox.ignoreLogs(['VirtualizedLists should never be nested']);
LogBox.ignoreAllLogs();

LogBox.ignoreLogs([
  "[react-native-gesture-handler] Seems like you\'re using an old API with gesture components, check out new Gestures system!",
]);

const App = () => {
  return (
    <Routes />
  )
}

export default App;
