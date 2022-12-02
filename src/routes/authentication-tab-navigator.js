
import React from 'react';
import LoginScreen from '@src/screens/login/login.screens';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SignupScreen from 'screens/signup/signup.screens';
import { colors, fonts } from 'utils/constants';
import ForgetScreen from 'screens/Forget/ForgetPassword.screen';

const Tab = createMaterialTopTabNavigator();

const AuthenticationTabNavigator = () => {
	return (
		<Tab.Navigator
			screenOptions={{
				tabBarLabelStyle: {
					...fonts.quicksandMedium14, borderColor: colors.gold,
				},
				tabBarStyle: { borderBottomColor: colors.gold, },
				tabBarIndicatorStyle: {
					borderBottomColor: colors.gold,
				}
			}}
		>
			<Tab.Screen options={{
				animationEnabled: true,
				tabBarIndicatorStyle: {
					backgroundColor: colors.gold
				}
			}}
			name="Login" component={LoginScreen} />
			<Tab.Screen options={{
				animationEnabled: true,
				tabBarIndicatorStyle: {
					backgroundColor: colors.gold
				}
			}} name="Signup" component={SignupScreen} />



			
		</Tab.Navigator>
	);
};

export default AuthenticationTabNavigator;
