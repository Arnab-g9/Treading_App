import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { ReactNode } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

interface props {
    children: ReactNode,
    statusBarColor?: string,
    statusBarTranslucent?: boolean,
    statusBarStyle?: 'dark-content' | 'light-content' | 'default'
}

const Base = ({ children, statusBarColor, statusBarTranslucent, statusBarStyle = 'dark-content' }: props) => {
    return (
        <SafeAreaView edges={["top"]} style={[styles.container]}>
            <StatusBar barStyle={statusBarStyle} translucent={statusBarTranslucent} backgroundColor={statusBarColor} />
            {children}
        </SafeAreaView>
    )
}

export default Base

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})