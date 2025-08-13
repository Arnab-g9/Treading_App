import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ImageSource } from '../../constants/assets/images'

const PrimaryAppHeader = () => {
    return (
        <View style={styles.header}>
            <View style={styles.headerContent}>
                <View style={styles.details}>
                    <View style={styles.primaryTextContainer}>
                        <Text style={styles.primaryColor}>Demo</Text>
                    </View>
                    <Text>10,000.00 USD</Text>
                </View>
                <Image source={ImageSource.optionsIcon} style={styles.optionIcon} />
            </View>
        </View>
    )
}

export default PrimaryAppHeader

const styles = StyleSheet.create({
    header: {
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    details: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center'
    },
    optionIcon: {
        height: 15,
        width: 5
    },
    headerContent: {
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderWidth: 0.5,
        flexDirection: 'row',
        borderRadius: 50,
        gap: 10,
        alignItems: 'center',
        borderColor: '#B9B9B8'
    },
    primaryColor: {
        color: 'green'
    },
    primaryTextContainer: {
        paddingHorizontal: 10,
        paddingVertical: 3,
        backgroundColor: '#D1E5D1',
        borderRadius: 50
    }
})