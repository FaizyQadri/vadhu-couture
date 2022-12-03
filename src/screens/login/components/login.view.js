import { ScrollView, Text, View } from 'react-native';
import React from 'react';
import styles from './login.styles';
import AccentButton from '@components/accent-button/accent-button.index';
import AccentTextInput from '@components/accent-textinput/accent-textinput.index';
import PropTypes from 'prop-types';

const LoginView = ({ onForget, onPress }) => {
	return (
		<ScrollView style={styles.root} contentContainerStyle={styles.wrapper}
			keyboardShouldPersistTaps={'always'}
			showsVerticalScrollIndicator={false}>
			<View style={styles.main}>
				<AccentTextInput placeholder='Enter your mobile number' />
				<AccentTextInput placeholder='Enter password' showEye={true} />
				<Text onPress={onForget} style={styles.forgetPassTxt}>{'Forgot your password ?'}</Text>
				<AccentButton title={'Login'} onPress={()=>onPress('HomeScreen')} />
			</View>
			<View style={styles.skipWrapper}>
				<Text style={styles.skipText}>{'Skip'}</Text>
			</View>
			<View style={styles.appVersionWrapper}>
				<Text styles={styles.appVersionTxt}>{'App version v1.0.12'}</Text>
			</View>
		</ScrollView>
	);
};

LoginView.propTypes = {
	onForget: PropTypes.func,
	onPress: PropTypes.func
};

export default LoginView;
