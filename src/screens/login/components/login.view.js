import { Text, TextInput, View } from 'react-native';
import React from 'react';
import styles from './login.styles';

const LoginView = () => {
	return (
		<View style={styles.root}>
			<View style={styles.main}>
				<TextInput
					placeholder='Enter your mobile number'
					style={styles.textInput} />
				<TextInput
					placeholder='Enter password'
					style={styles.textInput} />
			</View>
			<View style={styles.appVersionWrapper}>
				<Text>App version v1.0.12</Text>
			</View>
		</View>
	);
};

export default LoginView;
