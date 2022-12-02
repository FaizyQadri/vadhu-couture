
import React from 'react';
import LoginScreen from '@src/screens/login/login.screens';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SignupScreen from '@screens/signup/signup.screens';
import { colors, fonts, heightToDp, size, spacing, widthToDp } from '@utils/constants';
import { Image, StyleSheet, View } from 'react-native';
import commonStyles from '@utils/common-styles';


const LOGO_HEIGHT = heightToDp(19.25);
const LOGO_WIDTH = widthToDp(60.1);
const Tab = createMaterialTopTabNavigator();

const AuthenticationTabNavigator = () => {
	return (
		<View style={[commonStyles.root, styles.specificStyle]}>
			<View style={styles.logoContainer}>
				<Image
					source={require('@assets/images/saat_pheras_logo.png')}
					resizeMode='contain'
					resizeMethod='resize'
					style={styles.logo}
				/>
			</View>
			<Tab.Navigator
				style={styles.tabRoot}
				sceneContainerStyle={styles.sceneContainerStyle}
				screenOptions={{
					tabBarActiveTintColor: colors.gold,
					tabBarStyle: styles.tabBarStyle,
					tabBarInactiveTintColor: colors.grayishBlue,
				}}
			>
				<Tab.Screen
					name="LoginScreen"
					options={{
						tabBarLabel: 'Log in',
						animationEnabled: true,
						tabBarIndicatorStyle: styles.tabBarIndicatorStyle,
						tabBarLabelStyle: styles.tabBarLabelStyle,
					}}
					component={LoginScreen} />
				<Tab.Screen options={{
					animationEnabled: true,
					tabBarLabel: 'Sign Up',
					tabBarIndicatorStyle: styles.tabBarIndicatorStyle,
					tabBarLabelStyle: styles.tabBarLabelStyle,
				}}
				name="SignupScreen"
				component={SignupScreen} />
			</Tab.Navigator>
		</View>
	);
};

export default AuthenticationTabNavigator;


const styles = StyleSheet.create({
	specificStyle: {
		backgroundColor: colors.ue_red,
	},
	sceneContainerStyle: {
		paddingHorizontal: spacing.horizonatl_spacing,
		backgroundColor: colors.white
	},
	main: {
		flex: 1,
		paddingTop: spacing.horizonatl_spacing,
	},
	tabRoot: {
		flexGrow: 1,
		backgroundColor: colors.white,
		borderTopRightRadius: size.loginBorderRadius,
		borderTopLeftRadius: size.loginBorderRadius,
		elevation: 5
	},
	tabBarStyle: {
		shadowColor: colors.gold,
		paddingTop: spacing.horizonatl_spacing,
		marginHorizontal: spacing.horizonatl_spacing,
		elevation: 0,
	},
	tabBarLabelStyle: {
		...fonts.quicksandMedium14,
		borderColor: colors.gold,
		textTransform: 'capitalize',
	},
	tabBarIndicatorStyle: {
		backgroundColor: colors.gold,
	},
	logoContainer: {
		width: '100%',
		aspectRatio: 2,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: colors.ue_red,
	},
	logo: {
		height: LOGO_HEIGHT,
		width: LOGO_WIDTH

	}
});
