import { Image, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
// import { SafeAreaView } from 'react-native-safe-area-context'
import PrimaryAppHeader from '../../../components/Header/PrimaryAppHeader'
import Base from '../../../components/Wrapper/Base'
import { ScrollView } from 'react-native-gesture-handler'
import { ImageSource } from '../../../constants/assets/images'

const Trade = () => {
    return (
        <Base>
            <ScrollView contentContainerStyle={{ paddingBottom: 50, flexGrow: 1 }}>
                <PrimaryAppHeader />
                <View style={styles.body}>
                    <View style={styles.subHeader}>
                        <Text style={styles.title}>Trade</Text>
                        <Image source={ImageSource.clockIcon} style={styles.clockIcon} />
                    </View>
                </View>
            </ScrollView>
        </Base>

    )
}

export default Trade

const styles = StyleSheet.create({
    subHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 20
    },
    title: {
        fontSize: 20,
        fontWeight: 700,
        color: '#000'
    },
    body: {
        paddingHorizontal: 20
    },
    clockIcon: {
        width: 20,
        height: 20
    }
})