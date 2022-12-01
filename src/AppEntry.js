import {  KeyboardAvoidingView, SafeAreaView, StatusBar } from 'react-native';
import React from 'react';
import RootStackNavigator from 'routes/root-stack-navigator';
import commonStyles from 'utils/common-styles';
import { colors } from 'utils/constants';

const AppEntry = () => {
	return (
		<SafeAreaView style={[commonStyles.root]}>
			<KeyboardAvoidingView style={[commonStyles.root]}>
				<StatusBar 
					animated 
					backgroundColor={colors.strongRed} 
					barStyle='dark-content' />
				<RootStackNavigator />
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
};

export default AppEntry;
