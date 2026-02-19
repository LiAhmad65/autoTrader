import React from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import colors from '../utils/colors';
import Icons from '../assets/icons';

const Header = ({
    title,
    titleAllCaps,
    leftIcon,
    rightIcon,
    onLeftIconPress,
    onRightIconPress,
    rightTitle,
    mainStyle
}) => {
    return (
        <View style={[styles.mainContainer,mainStyle]}>
            <TouchableOpacity style={styles.leftIconContainer} onPress={onLeftIconPress}>
                <Image
                    source={leftIcon}
                    style={styles.leftIcon}
                />
            </TouchableOpacity>
            {title && <Text style={styles.title}>{titleAllCaps ? title?.toUpperCase() : title}</Text>}
            <TouchableOpacity style={styles.rightIconContainer} onPress={onRightIconPress}>
                {rightTitle ? <Text style={styles.rightText}>{rightTitle}</Text> :
                    <Image
                        source={rightIcon}
                        style={styles.rightIcon}
                    />}
            </TouchableOpacity>
        </View>
    )
}

export default Header;

const styles = StyleSheet.create({
    mainContainer: {
        width: "100%",
        height: 50,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 10
    },
    title: {
        textAlign: "center",
        fontSize: 14,
        fontWeight: "600",
        color: colors.appBlack
    },
    leftIconContainer: {
        width: 70,
        height: 50,
        position: "absolute",
        left: 0,
        top: 0,
        alignItems: "center",
        justifyContent: "center"
    },
    leftIcon: {
        width: 15,
        height: 15,
        tintColor: colors.appBlack,
        resizeMode: "contain"
    },
    rightIconContainer: {
        width: 70,
        height: 50,
        position: "absolute",
        right: 0,
        top: 0,
        alignItems: "center",
        justifyContent: "center"
    },
    rightIcon: {
        width: 15,
        height: 15,
        tintColor: colors.appBlack,
        resizeMode: "contain"
    },
    rightText: {
        fontSize: 14,
        fontWeight: "500",
        color: colors.appBlack
    }
})