import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ScreenNames } from './constants';
import Accounts from '../fetures/Accounts/screens/Accounts';
import Trade from '../fetures/Trade/screens/Trade';
const Tab = createBottomTabNavigator();


const AppNavigation = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator screenOptions={{
                headerShown: false
            }}>
                <Tab.Screen name={ScreenNames.ACCOUNTS} component={Accounts} />
                <Tab.Screen name={ScreenNames.TRADE} component={Trade} />
                <Tab.Screen name={ScreenNames.INSIGHTS} component={Accounts} />
                <Tab.Screen name={ScreenNames.PERFORMANCE} component={Accounts} />
                <Tab.Screen name={ScreenNames.PROFILE} component={Accounts} />
            </Tab.Navigator>

        </NavigationContainer>
    )
}

export default AppNavigation;

const styles = StyleSheet.create({})