
import React from 'react';
import LoginScreen from '@src/screens/login/login.screens';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SignupScreen from '@screens/signup/signup.screens';
import { colors, fonts, spacing } from '@utils/constants';
import { View } from 'react-native';
import commonStyles from '@utils/common-styles';

const Tab = createMaterialTopTabNavigator();

const AuthenticationTabNavigator = () => {
	return (
		<View style={[commonStyles.root]}>
			<View style={{
				flexGrow: 1,
				paddingHorizontal: spacing.horizonatl_spacing
			}}>
				<Tab.Navigator
					screenOptions={{						
						tabBarActiveTintColor: colors.gold,
						tabBarInactiveTintColor: colors.grayishBlue
					}}
				>
					<Tab.Screen
						name="LoginScreen"
						options={{
							tabBarLabel: 'Log in',
							animationEnabled: true,
							tabBarIndicatorStyle: {
								backgroundColor: colors.gold
							},
							tabBarLabelStyle: {
								...fonts.quicksandMedium14,
								borderColor: colors.gold,
								textTransform: 'capitalize',
							},
						}}
						component={LoginScreen} />
					<Tab.Screen options={{
						animationEnabled: true,
						tabBarLabel: 'Sign Up',
						tabBarIndicatorStyle: {
							backgroundColor: colors.gold
						},
						tabBarLabelStyle: {
							...fonts.quicksandMedium14,
							borderColor: colors.gold,
							textTransform: 'capitalize',
						},
					}}
					name="SignupScreen"
					component={SignupScreen} />
				</Tab.Navigator>
			</View>
		</View>
	);
};

export default AuthenticationTabNavigator;
