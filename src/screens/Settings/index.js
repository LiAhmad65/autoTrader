import React from 'react';
import {
  Alert,
  SafeAreaView,
  View
} from 'react-native';
import styles from './styles';
import SettingsHeader from '../../chunks/Settings/SettingsHeader';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import ArrowButton from '../../chunks/Settings/ArrowButton';
import Icons from '../../assets/icons';
import Images from '../../assets/images';
import { StackActions } from '@react-navigation/native';

const Settings = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.mainContainer}>
      <SettingsHeader />
      <KeyboardAwareScrollView style={{ width: "100%" }}>
        <View style={styles.innerContainer}>

          <View style={styles.cardContainer}>
            <ArrowButton
              title={"John Doe"}
              icon={Images.placeholder}
              iconStyle={{
                width: 40,
                height: 40,
                tintColor: null,
                borderRadius: 100,
                resizeMode: "cover",
              }}
              onPress={() => navigation.navigate("Profile")}
            />
          </View>

          <View style={styles.cardContainer}>
            <ArrowButton
              title={"Change Password"}
              icon={Icons.lockIcon}
              onPress={() => Alert.alert("in progress")}
            />
          </View>

          <View style={styles.cardContainer}>
            <ArrowButton
              title={"About Us"}
              icon={Icons.infoShieldIcon}
              onPress={() => Alert.alert("in progress")}
            />
            <ArrowButton
              title={"Privacy Policy"}
              icon={Icons.infoShieldIcon}
              mainStyle={{ marginVertical: 20 }}
              onPress={() => Alert.alert("in progress")}
            />
            <ArrowButton
              title={"Terms & Conditions"}
              icon={Icons.infoShieldIcon}
              onPress={() => Alert.alert("in progress")}
            />
          </View>

          <View style={styles.cardContainer}>
            <ArrowButton
              title={"Logout"}
              icon={Icons.logoutIcon}
              onPress={() =>navigation.dispatch(StackActions.replace('AuthStack'))}
            />
          </View>

        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView >
  )
}

export default Settings;
