import { Text,  View } from 'react-native';
import React from 'react';
import styles from './login.styles';
import AccentButton from 'components/accent-button/accent-button.index';
import AccentTextInput from 'components/accent-textinput/accent-textinput.index';

const LoginView = () => {
	return (
		<View style={styles.root}>
			<View style={styles.main}>
				<AccentTextInput placeholder='Enter your mobile number'/>
				<AccentTextInput placeholder='Enter password'/>
			</View>
			<AccentButton title={'Login'}/>
			<View style={styles.appVersionWrapper}>
				<Text styles={styles.appVersionTxt}>App version v1.0.12</Text>
			</View>
		</View>
	);
};

export default LoginView;
