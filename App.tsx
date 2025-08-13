import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigation from './src/navigation';
const App = () => {
  return (
    <GestureHandlerRootView style={styles.container}>
      <AppNavigation />
    </GestureHandlerRootView>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
})