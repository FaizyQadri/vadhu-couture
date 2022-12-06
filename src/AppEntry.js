import {  Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, StatusBar,TouchableWithoutFeedback } from 'react-native';
import React from 'react';
import RootStackNavigator from '@routes/root-stack-navigator';
import commonStyles from '@utils/common-styles';
import { colors } from '@utils/constants';

const AppEntry = () => {
	return (
		
		<SafeAreaView style={[commonStyles.root]}>
			<TouchableWithoutFeedback onPress={Keyboard.dismiss}>
				<KeyboardAvoidingView style={[commonStyles.root]} behavior={Platform.OS==='ios'?'padding':undefined}>
					<StatusBar 
						animated 
						backgroundColor={colors.ue_red} 
						barStyle='dark-content' />
					<RootStackNavigator />
				</KeyboardAvoidingView>
			</TouchableWithoutFeedback>
		</SafeAreaView>
	);
};

export default AppEntry;
