
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthenticationTabNavigator from './authentication-tab-navigator';
import { NavigationContainer } from '@react-navigation/native';
import { constantRefs } from 'utils/constants';
import ForgetScreen from 'screens/Forget/ForgetPassword.screen';
import ResetPasswordScreen from 'screens/Reset/ResetPassword.screen';
import SuccessScreen from 'screens/Success/Success.screen';
import OtpScreen from 'screens/Otp/Otp.screen';

const Stack = createNativeStackNavigator();

const RootStackNavigator = () => {
	return (
		<NavigationContainer ref={constantRefs.navigationRef}>
			<Stack.Navigator
				screenOptions={{ gestureEnabled: true }}
				initialRouteName='Forget'>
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
						<Stack.Screen
						name='Forget'
						component={ForgetScreen}
						options={{
							headerShown: false
						}}
					/>

<Stack.Screen
						name='Reset'
						component={ResetPasswordScreen}
						options={{
							headerShown: false
						}}
					/>

<Stack.Screen
						name='Success'
						component={SuccessScreen}
						options={{
							headerShown: false
						}}
					/>

<Stack.Screen
						name='Otp'
						component={OtpScreen}
						options={{
							headerShown: false
						}}
					/>
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default RootStackNavigator;
