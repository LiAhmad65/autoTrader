import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    View,
    Text,
    TouchableOpacity,
    Image
} from 'react-native';
import styles from './styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Header from '../../components/Header';
import Icons from '../../assets/icons';
import Images from '../../assets/images';
import colors from '../../utils/colors';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/Appbutton';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import RadioGroup from '../../components/RadioGroup';


const Profile = ({ navigation }) => {

    const [image, setImage] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [isDisabled, setIsDisabled] = useState(true)

    const options = {
        opacity: 0.3,
        mediaType: 'photo',
        videoQuality: 'low',
        quality: 0.1,

    }

    const showCamera = () => {
        launchCamera(options, callback);
        // uri = null
    }
    const showLibrary = () => {
        launchImageLibrary(options, callback)
        setImage(false)
        // uri = null
    }

    const callback = async response => {
        if (response.didCancel) {
            // uri = userInfo?.profile_picture
        }
        else if (response.error) {
            console.log('ImagePicker Error: ', response.error);
        }
        else {
            const source = {
                uri: response.assets[0].uri,
                name: response.assets[0].fileName,
                type: response.assets[0].type,
            };
            setImage(source)
        }
        setShowModal(false)
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            {showModal ? <View style={styles.absoluteContainer}>
                <View style={styles.optionsContainer}>
                    <AppButton
                        title={"Open Camera"}
                        onPress={() => showCamera()}
                    />
                    <AppButton
                        title={"Open Gallery"}
                        mainStyle={{ marginVertical: 10 }}
                        onPress={() => showLibrary()}
                    />
                    <AppButton
                        title={"Cancel"}
                        onPress={() => setShowModal(false)}
                    />
                </View>
            </View> : null}
            <Header
                leftIcon={Icons.backArrowIcon}
                onLeftIconPress={() => navigation.goBack()}
                rightTitle={isDisabled ? "Edit" : "Save"}
                onRightIconPress={() => setIsDisabled(!isDisabled)}
            />
            <KeyboardAwareScrollView style={{ width: "100%" }}>
                <View style={styles.innerContainer}>

                    <View style={styles.profileContainer}>
                        <TouchableOpacity style={styles.imageContainer} disabled={isDisabled} onPress={() => setShowModal(true)}>
                            <Image
                                source={image ? image : Images.placeholder}
                                style={{ width: "100%", height: "100%", resizeMode: "cover", borderRadius: 100 }}
                            />
                        </TouchableOpacity>
                        <Text style={styles.nameText}>John Doe</Text>
                    </View>

                    <Text style={styles.cardTitle}>History</Text>
                    <View style={styles.cardContainer}>
                        <AppInput
                            title={"First Name"}
                            placeholder={"John"}
                            showMandatoryStar={true}
                            editable={!isDisabled}
                        />
                        <AppInput
                            title={"Last Name"}
                            placeholder={"Doe"}
                            editable={!isDisabled}
                        />
                        <AppInput
                            title={"Full Address"}
                            placeholder={"Suit#123"}
                            showMandatoryStar={true}
                            editable={!isDisabled}
                        />
                        <AppInput
                            title={"Region"}
                            placeholder={"California"}
                            showMandatoryStar={true}
                            editable={!isDisabled}
                        />
                        <AppInput
                            title={"Sub Region"}
                            placeholder={"NY"}
                            showMandatoryStar={true}
                            editable={!isDisabled}
                        />
                        <AppInput
                            title={"Mobile"}
                            placeholder={"+02XXXXXXXX"}
                            showMandatoryStar={true}
                            editable={!isDisabled}
                        />
                        <AppInput
                            title={"Phone 1"}
                            placeholder={"+02XXXXXXXX"}
                            editable={!isDisabled}
                        />
                        <AppInput
                            title={"Phone 2"}
                            placeholder={"+02XXXXXXXX"}
                            editable={!isDisabled}
                        />
                    </View>

                    <View style={styles.bottomContainer}>
                        <View style={{ width: "100%", padding: 10 }}>
                            <AppInput
                                title={"Whatsapp Number (with country code. Ex +231234567890)"}
                                placeholder={"+02XXXXXXXX"}
                                editable={!isDisabled}
                            />
                            <RadioGroup
                                title={"User Type"}
                                showMandatoryStar={true}
                                keyToRender={"label"}
                                direction={"row"}
                                items={[
                                    { id: "1", label: "Dealer" },
                                    { id: "2", label: "Private Seller" },
                                ]}
                                onChange={(item) => console.log("item==>>", item)}
                                disabled={isDisabled}
                            />
                        </View>
                        <View style={styles.buttonContainer}>
                            <AppButton
                                title={"Update Profile"}
                                mainStyle={{
                                    width: 140,
                                    height: 40
                                }}
                                onPress={()=>setIsDisabled(true)}
                                disabled={isDisabled}
                            />
                        </View>
                    </View>

                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    )
}

export default Profile;
