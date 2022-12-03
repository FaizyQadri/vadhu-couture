import { ScrollView, Text, View } from 'react-native';
import React from 'react';
import styles from './signup.styles';
import AccentTextInput from '@components/accent-textinput/accent-textinput.index';
import AccentButton from '@components/accent-button/accent-button.index';
import { colors } from '@utils/constants';
import CheckBox from '@react-native-community/checkbox';

const SignupView = () => {
	return (
		<ScrollView style={styles.root}
			contentContainerStyle={styles.wrapper}
			keyboardShouldPersistTaps={'always'}
			showsVerticalScrollIndicator={false}>
			<View style={styles.main}>
				<AccentTextInput placeholder='Enter your Name' />
				<AccentTextInput placeholder='Enter your Mobile Number' />
				<AccentTextInput placeholder='Enter your Email ID' />
				<AccentTextInput placeholder='Enter New Password' showEye={true} />
				<View>
					<View style={styles.checkboxWrapper}>
						<CheckBox
							style={styles.checkbox}
							boxType={'square'}
							onCheckColor={colors.black}
							tintColors={{
								true: colors.ue_red,
								false: colors.grayishBlue,
							}}
							tintColor={colors.grayishBlue}
							onFillColor={colors.grayishBlue}
							onTintColor={colors.grayishBlue}

						/>
						<Text style={styles.termsTxt}>
							{'I agree to'}
							<Text
								style={styles.termPrivacy}>
								{' Terms of Service'}
							</Text>
							{' & '}
							<Text style={styles.termPrivacy}>
								{'the Privacy Policy'}
							</Text>
						</Text>
					</View>
				</View>
				<AccentButton title={'Sign Up'} />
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

export default SignupView;
