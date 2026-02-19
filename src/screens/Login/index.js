import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    SafeAreaView,
    Image,
    Alert,
} from 'react-native';
import styles from './styles';
import Images from '../../assets/images';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/Appbutton';
import Icons from '../../assets/icons';
import Checkbox from '../../components/Checkbox';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { StackActions } from '@react-navigation/native';
import colors from '../../utils/colors';

const Login = ({ navigation }) => {

    const [credentials, setCredentials] = useState()
    const [isRemebered, setIsRemebered] = useState(false)
    const [missingField, setMissingField] = useState("")
    const [inputFormat, setInputFormat] = useState("")

    useEffect(() => {
        if (credentials?.email && !(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(credentials?.email))) {
            setMissingField("email")
            setInputFormat("email")
        }
        else {
            setMissingField("")
            setInputFormat("")
        }
    }, [credentials])

    const checkInput = () => {
        if (!credentials?.email || credentials?.email?.length <= 0) setMissingField("email")
        else if (!credentials?.password || credentials?.password?.length <= 0) setMissingField("password")
        else {
            setMissingField("")
            setInputFormat("")
            navigation.dispatch(StackActions.replace('HomeStack'))
            Alert.alert("Login successfully!")
        }
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            <KeyboardAwareScrollView style={{
                width: "100%"
            }}>
                <View style={styles.innerContainer}>
                    <Image
                        source={Images.Splash}
                        style={{ width: 200, height: 200, resizeMode: 'contain', }}
                    />
                    <Text style={styles.welcomeText}>Welcome!</Text>
                    <Text style={styles.subHeadingText}>Use credentials to access your account.</Text>
                    <AppInput
                        placeholder={"Email"}
                        keyboardType={"email-address"}
                        isMandatory={missingField === "email"}
                        warningMessage={inputFormat === "email" ? "Please enter correct email (abc@gmail.com)" : ""}
                        placeholderTextColor={missingField === "email" ? colors.warningRed : ""}
                        rightIcon={inputFormat === "email" ? Icons.warningIcon : ""}
                        onChange={(text) => setCredentials({ ...credentials, "email": text })}
                    />
                    <AppInput
                        placeholder={"Password"}
                        isMandatory={missingField === "password"}
                        secureTextEntry={true}
                        placeholderTextColor={missingField === "password" ? colors.warningRed : ""}
                        onChange={(text) => setCredentials({ ...credentials, "password": text })}
                    />
                    <View style={styles.rowContainer}>
                        <Checkbox
                            isSelected={isRemebered}
                            title={"Remember Me"}
                            onChange={() => setIsRemebered(!isRemebered)}
                        />
                        <Text onPress={() => Alert.alert("In progress")} style={styles.forgotPasswordText}>Forgot Password?</Text>
                    </View>
                    <AppButton
                        title={"Enter your account"}
                        titleAllCaps={true}
                        mainStyle={{ width: "95%", marginVertical: 10 }}
                        leftIcon={Icons.lockIcon}
                        onPress={() => checkInput()}
                    />
                    <Text style={styles.dontHaveAccountText}>Don't have an account?</Text>
                    <Text onPress={() => navigation.navigate("Register")} style={styles.registerText}>Click here to register.</Text>
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    )
}

export default Login
