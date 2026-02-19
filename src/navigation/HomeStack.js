import React from "react";
import {
    View,
    Image,
    Text
} from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Screens
import Home from "../screens/Home";
import Explore from "../screens/Explore";
import Add from "../screens/Add";
import Notification from "../screens/Notification";
import Settings from "../screens/Settings";
import colors from "../utils/colors";
import Icons from "../assets/icons";
import Profile from "../screens/Profile";


const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

const SettingStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
        >
            <Stack.Screen name="Settings" component={Settings} />
            <Stack.Screen name="Profile" component={Profile} />
        </Stack.Navigator>
    )
}

const BottomTabStack = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: { padding: 20 }
            }}>
            <Tab.Screen name="Home" component={Home}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            <View style={{
                                width: "auto",
                                alignItems: "center",
                            }}>
                                <Image
                                    style={{
                                        width: 20,
                                        height: 20,
                                        tintColor: focused ? colors.warningRed : colors.appGolden
                                    }}
                                    resizeMode='contain'
                                    source={Icons.homeIcon}
                                />
                                <Text style={{
                                    color: focused ? colors.warningRed : colors.appGolden,
                                    fontWeight: "400",
                                    marginTop: 5,
                                    fontSize: 12
                                }}>Home</Text>
                            </View>
                        )
                    }
                }}
            />
            <Tab.Screen name="Explore" component={Explore}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            <View style={{
                                width: "auto",
                                alignItems: "center",
                            }}>
                                <Image
                                    style={{
                                        width: 20,
                                        height: 20,
                                        tintColor: focused ? colors.warningRed : colors.appGolden
                                    }}
                                    resizeMode='contain'
                                    source={Icons.exploreIcon}
                                />
                                <Text style={{
                                    color: focused ? colors.warningRed : colors.appGolden,
                                    fontWeight: "400",
                                    marginTop: 5,
                                    fontSize: 12
                                }}>Explore</Text>
                            </View>
                        )
                    }
                }}
            />
            <Tab.Screen name="Add" component={Add}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            <View style={{
                                width: "auto",
                                alignItems: "center",
                            }}>
                                <Image
                                    style={{
                                        width: 20,
                                        height: 20,
                                        tintColor: focused ? colors.warningRed : colors.appGolden
                                    }}
                                    resizeMode='contain'
                                    source={Icons.addIcon}
                                />
                                <Text style={{
                                    color: focused ? colors.warningRed : colors.appGolden,
                                    fontWeight: "400",
                                    marginTop: 5,
                                    fontSize: 12
                                }}>Add</Text>
                            </View>
                        )
                    }
                }} />
            <Tab.Screen name="Notification" component={Notification}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            <View style={{
                                width: "auto",
                                alignItems: "center",
                            }}>
                                <Image
                                    style={{
                                        width: 20,
                                        height: 20,
                                        tintColor: focused ? colors.warningRed : colors.appGolden
                                    }}
                                    resizeMode='contain'
                                    source={Icons.notificationIcon}
                                />
                                <Text style={{
                                    color: focused ? colors.warningRed : colors.appGolden,
                                    fontWeight: "400",
                                    marginTop: 5,
                                    fontSize: 12
                                }}>Notification</Text>
                            </View>
                        )
                    }
                }}
            />
            <Tab.Screen name="Profile" component={SettingStack}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            <View style={{
                                width: "auto",
                                alignItems: "center",
                            }}>
                                <Image
                                    style={{
                                        width: 20,
                                        height: 20,
                                        tintColor: focused ? colors.warningRed : colors.appGolden
                                    }}
                                    resizeMode='contain'
                                    source={Icons.settingIcon}
                                />
                                <Text style={{
                                    color: focused ? colors.warningRed : colors.appGolden,
                                    fontWeight: "400",
                                    marginTop: 5,
                                    fontSize: 12
                                }}>Profile</Text>
                            </View>
                        )
                    }
                }}
            />
        </Tab.Navigator>
    )
}

const HomeStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
            initialRouteName="BottomTabStack"
        >
            <Stack.Screen name="BottomTabStack" component={BottomTabStack} />
            {/* <Stack.Screen name="Profile" component={Profile} /> */}
        </Stack.Navigator>
    )
}
export default HomeStack;