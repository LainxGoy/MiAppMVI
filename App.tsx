/**
 * App Principal - React Native con Patrón MVI
 * 
 * Este es el punto de entrada de la aplicación que implementa
 * el patrón Model-View-Intent (MVI)
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CounterView } from './src/views/CounterView';
import { CounterStore } from './src/stores/CounterStore';

// Crear instancia del store (en una app real, esto podría estar en un contexto)
const counterStore = new CounterStore();

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#000' : '#FFF'}
      />
      <CounterView store={counterStore} />
    </SafeAreaProvider>
  );
}

export default App;
