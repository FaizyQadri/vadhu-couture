import { View } from 'react-native';
import React from 'react';
import styles from './signup.styles';
import AccentTextInput from 'components/accent-textinput/accent-textinput.index';
import AccentButton from 'components/accent-button/accent-button.index';

const SignupView = () => {
	return (
		<View style={styles.root}>
			<View style={styles.main}>
				<AccentTextInput placeholder='Enter your Name' />
				<AccentTextInput placeholder='Enter your Mobile Number' />
				<AccentTextInput placeholder='Enter your Email ID' />
				<AccentTextInput placeholder='Enter New Password' showEye={true} />
			</View>
			<AccentButton title={'Sign Up'} />
		</View>
	);
};

export default SignupView;
