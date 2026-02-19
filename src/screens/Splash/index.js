import React, { useEffect } from 'react'
import {
    Image,
    SafeAreaView
} from 'react-native'
import styles from './styles';
import Images from '../../assets/images';
import { useIsFocused } from '@react-navigation/native';


const Splash = ({ navigation }) => {

    const isFocused = useIsFocused()

    useEffect(() => {
        setTimeout(() => {
            navigation.navigate("AuthStack")
        }, 3000)
    }, [isFocused])

    return (
        <SafeAreaView style={styles.mainContainer}>
            <Image
                source={Images.Splash}
                style={{ width: '50%', height: 375, resizeMode: 'contain' }}
            />
        </SafeAreaView>
    )
}

export default Splash;
