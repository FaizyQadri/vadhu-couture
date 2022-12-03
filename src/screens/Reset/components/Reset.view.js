import { Text, View } from 'react-native';
import React from 'react';
import styles from './reset.styles';
import { colors, fonts } from '@utils/constants';
import GlobalTextInput from '@components/GlobalTextInput/GlobalTextInput';
import GlobalButton from '@components/global.button/global.button';
import { password, setPassword } from '../reset.hook';
import PadLock from '@assets/svg/pad-lock';
import Check from '@assets/svg/check';
import EyeOpen from '@assets/svg/eye-open';
import EyeClose from '@assets/svg/eye-close';
const ResetView = () => {
	// function
	const togglePassword = () => {
		console.log('asdasdad');
		setPassword(!password);
	};
	return (
		<View style={styles.root}>
			<View style={styles.forgetPasswordBackgroung}>

				<View style={styles.alignContainer}>
					<Text style={{ ...fonts.quicksandMedium24, color: colors.white }}>Reset Password</Text>
					<Text style={{ ...fonts.quicksandMedium15, color: colors.white, marginTop: 10 }}>Name: At least 9 characters with uppercase, lowercase letters</Text>
				</View>
				<View style={styles.subContainer}>
					<View style={styles.containerMargin}>
						<GlobalTextInput name="New Password" leftSvg={<PadLock />} rigthSvg={<Check
							width={15}
							height={15}
						/>} externalStyle={styles.marginVerticalStyle} />
						<GlobalTextInput name="Confirm Password" leftSvg={<PadLock />} rigthSvg={password ? <EyeOpen width={17} height={17} /> : <EyeClose width={17} height={17} />} onpress={togglePassword} externalStyle={styles.marginVerticalStyle} />
					</View>
					<View style={styles.marginHorizontalContainer}>
						<GlobalButton name="Reset" />
					</View>
				</View>
			</View>
		</View>
	);
};

export default ResetView;
