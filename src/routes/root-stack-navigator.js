
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthenticationTabNavigator from './authentication-tab-navigator';
import { NavigationContainer } from '@react-navigation/native';
import { constantRefs } from '@utils/constants';
import SuccessScreen from '@screens/success/success.screen';
import OtpScreen from '@screens/otp/otp.screen';
import HomeScreen from '@screens/home/home.screens';
import ResetPasswordScreen from '@screens/reset/reset-password.screen';
import ForgetScreen from '@screens/forget/forget-password.screen';
import ContactUsScreen from '@screens/contact-us/contact-us.screen';


const Stack = createNativeStackNavigator();

const RootStackNavigator = () => {
	return (
		<NavigationContainer ref={constantRefs.navigationRef}>
			<Stack.Navigator
				screenOptions={{ gestureEnabled: true }}
				initialRouteName='AuthenticationTabNavigator'>
				<Stack.Group
					screenOptions={{
						animation: 'slide_from_bottom'
					}}>
					<Stack.Screen
						name='AuthenticationTabNavigator'
						component={AuthenticationTabNavigator}
						options={{
							headerShown: false
						}}
					/>					 
				</Stack.Group>
				<Stack.Group
					screenOptions={{
						animation: 'flip'
					}}>
					<Stack.Screen
						name='HomeScreen'
						component={HomeScreen}
						options={{
							headerShown: false
						}}
					/>
					<Stack.Screen
						name='ForgetScreen'
						component={ForgetScreen}
						options={{
							headerShown: false
						}}
					/>
					<Stack.Screen
						name='ResetPasswordScreen'
						component={ResetPasswordScreen}
						options={{
							headerShown: false
						}}
					/>
					<Stack.Screen
						name='SuccessScreen'
						component={SuccessScreen}
						options={{
							headerShown: false
						}}
					/>
					<Stack.Screen
						name='OtpScreen'
						component={OtpScreen}
						options={{
							headerShown: false
						}}
					/>
				</Stack.Group>
				{/* <Stack.Screen
					name='ForgetScreen'
					component={ForgetScreen}
					options={{
						headerShown: false
					}}
				/>

				<Stack.Screen
					name='ResetPasswordScreen'
					component={ResetPasswordScreen}
					options={{
						headerShown: false
					}}
				/>

				<Stack.Screen
					name='SuccessScreen'
					component={SuccessScreen}
					options={{
						headerShown: false
					}}
				/>

				<Stack.Screen
					name='OtpScreen'
					component={OtpScreen}
					options={{
						headerShown: false
					}}
				/> */}

				<Stack.Screen
					name='ContactUs'
					component={ContactUsScreen}
					options={{
						headerShown: false
					}}
				/>
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default RootStackNavigator;
