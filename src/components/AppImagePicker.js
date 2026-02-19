import React from 'react';
import {
    StyleSheet,
    Text,
    View
} from 'react-native';
import colors from '../utils/colors';

const AppImagePicker = ({
    title,
    titleAllCaps,
    onChange
}) => {
    return (
        <View style={styles.mainContainer}>
            <Text style={styles.titleText}>{titleAllCaps ? title?.toUpperCase() : title}</Text>
            <View style={styles.innerContainer}>

            </View>
        </View>
    )
}

export default AppImagePicker

const styles = StyleSheet.create({
    mainContainer: {
        width: "100%",
    },
    titleText: {
        fontSize: 14,
        marginBottom: 10,
        color: colors.appBlack
    },
    innerContainer: {
        width: "100%",
        flexDirection:"row",
        justifyContent:"space-between",
        borderWidth:1,
        borderRadius:5
    }
})