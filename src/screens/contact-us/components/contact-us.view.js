import { Text,  View } from 'react-native';
import React from 'react';
import styles from './contact-us.styles';
import { colors, fonts } from '@utils/constants';
import GlobalTextInput from '@components/global.textInput/global.textInput';
import GlobalButton from '@components/global.button/global.button';
import BackArrow from '@assets/svg/back-arrow';

const ForgetView = () => {
	return (
		<View style={styles.root}>
			<View style={styles.forgetPasswordBackgroung}>
				<View style={styles.marginContainer}>
					<BackArrow />
				</View>
				<View style={styles.alignContainer}>
					<Text style={{ ...fonts.quicksandMedium24, color: colors.white }}>Forgot Password</Text>
					<Text style={{ ...fonts.quicksandMedium15, color: colors.white, marginTop: 10 }}>Enter your Mobile No</Text>
				</View>
				<View style={styles.subContainer}>
					<View style={styles.containerMargin}>
						<GlobalTextInput />
					</View>
					<View style={styles.marginHorizontalContainer}>
						<GlobalButton name="Send" />
					</View>
				</View>
			</View>
		</View>
	);
};

export default ForgetView;
