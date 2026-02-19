import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import colors from '../utils/colors';

const RadioGroup = ({
    items,
    defaultValue,
    onChange,
    title,
    titleAllCaps,
    showMandatoryStar,
    keyToRender,
    direction,
    disabled
}) => {

    const [list, setList] = useState()

    useEffect(() => {
        items && setList(items)
    }, [items])



    return (
        <View style={styles.mainContainer}>
            {title && <Text style={styles.titleStyle}>{titleAllCaps ? title?.toUpperCase() : title}<Text style={{ color: colors.warningRed }}>{showMandatoryStar ? "*" : ""}</Text></Text>}
            <View style={{
                width: "auto",
                flexDirection: direction === "row" ? "row" : "column"
            }}>
                {
                    list && list?.map((item, index) => {
                        return (
                            <TouchableOpacity disabled={disabled} style={styles.innerRowContainer} key={index}
                                onPress={() => {
                                    let tempData = [...list]
                                    tempData?.forEach(element => {
                                        element?.id === item?.id ? element.isSelected = true : element.isSelected = false
                                    });
                                    onChange && onChange(item)
                                    setList(tempData)
                                }}
                            >
                                <View style={[styles.mainRoundContainer, { borderColor: item?.isSelected ? colors.blueBg : colors.borderColor }]}>
                                    {item?.isSelected && <View style={styles.selectedContainer}></View>}
                                </View>
                                <Text style={styles.keyText}>{keyToRender ? item[keyToRender] : ""}</Text>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
        </View>
    )
}

export default RadioGroup

const styles = StyleSheet.create({
    mainContainer: {
        width: "auto",
    },
    titleStyle: {
        fontSize: 14,
        marginBottom: 10,
        color: colors.appBlack
    },
    innerRowContainer: {
        width: "auto",
        flexDirection: "row",
        alignItems: "center"
    },
    mainRoundContainer: {
        width: 20,
        height: 20,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 100
    },
    selectedContainer: {
        width: 12,
        height: 12,
        borderRadius: 100,
        backgroundColor: colors.blueBg
    },
    keyText: {
        marginHorizontal: 10,
        color: colors.appBlack
    }
})