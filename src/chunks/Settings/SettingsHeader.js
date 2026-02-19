import React, { useState } from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Icons from '../../assets/icons';
import colors from '../../utils/colors';
import AppInput from '../../components/AppInput';

const SettingsHeader = ({
    title,
    titleAllCaps,
    onSearchPress,
    onGlobePress,
    rightFirstIcon,
    rightSecondIcon,
    mainStyle
}) => {

    const [showSearch, setShowSearch] = useState(false)

    return (
        <View style={[styles.mainContainer, { mainStyle }]}>
            <View style={styles.leftContainer}>
                {showSearch ? <AppInput
                    placeholder={"Search here"}
                    mainStyle={{
                        width:"80%"
                    }}
                /> :
                    <>
                        <Image
                            source={Icons.exploreIcon}
                            style={{ width: 25, height: 25, resizeMode: "contain", tintColor: colors.appBlack }}
                        />
                        <Text style={styles.titleText}>{title ? title : titleAllCaps ? title?.toUpperCase() : "Settings"}</Text>
                    </>}
            </View>
            <View style={styles.rightContainer}>
                <TouchableOpacity style={styles.iconContainer} onPress={onSearchPress?onSearchPress:()=>setShowSearch(!showSearch)}>
                    <Image
                        source={rightFirstIcon ? rightFirstIcon : Icons.searchIcon}
                        style={styles.rightIcons}
                    />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconContainer} onPress={onGlobePress}>
                    <Image
                        source={rightSecondIcon ? rightSecondIcon : Icons.globeIcon}
                        style={styles.rightIcons}
                    />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default SettingsHeader

const styles = StyleSheet.create({
    mainContainer: {
        width: "100%",
        height: 60,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 10
    },
    leftContainer: {
        width: "auto",
        flexDirection: "row",
        alignItems: "center"
    },
    titleText: {
        marginHorizontal: 10,
        fontSize: 14,
        fontWeight: "bold",
        color: colors.appBlack
    },
    rightContainer: {
        width: "auto",
        flexDirection: "row",
        alignItems: "center"
    },
    iconContainer: {
        width: 30,
        height: 30,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10
    },
    rightIcons: {
        width: 20,
        height: 20,
        resizeMode: "contain",
        tintColor: colors.appBlack
    }
})