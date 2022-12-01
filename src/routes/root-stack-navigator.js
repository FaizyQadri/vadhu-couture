
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthenticationTabNavigator from './authentication-tab-navigator';
import { NavigationContainer } from '@react-navigation/native';
import { constantRefs } from 'utils/constants';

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
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default RootStackNavigator;
