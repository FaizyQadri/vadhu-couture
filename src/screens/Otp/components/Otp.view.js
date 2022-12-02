import { Text, TextInput, View } from 'react-native';
import React from 'react';
import styles from './Otp.styles';
import { colors, fonts } from 'utils/constants';
import GlobalTextInput from 'components/GlobalTextInput/GlobalTextInput';
import GlobalButton from 'components/global.button/global.button';
import BackArrow from '../assets/BackArrow';
const OtpView = () => {
	return (
		<View style={styles.root}>
			<View style={styles.forgetPasswordBackgroung}>
			
				<View style={styles.alignContainer}>
					<Text style={{...fonts.quicksandMedium24,color:colors.white}}>OTP Verification </Text>
					<Text style={{...fonts.quicksandMedium15,color:colors.white,marginTop:10}}>Enter 4 digital verification code sent to your mobile number</Text>
				</View>
		        <View style={styles.subContainer}>
					<View style={styles.containerMargin}>
			       {/* <GlobalTextInput name="New Password" leftSvg={<BackArrow/>} rigthSvg={<BackArrow/>}  externalStyle={styles.marginVerticalStyle}/>
			       <GlobalTextInput name="Confirm Password" leftSvg={<BackArrow/>} rigthSvg={<BackArrow/>} externalStyle={styles.marginVerticalStyle}/> */}
					</View>
					<View style={styles.marginHorizontalContainer}>
					<GlobalButton name="verify"/>
					</View>
					<View style={styles.alignItemCenter}>
						<Text style={styles.receiveCodeFontStyle}>Didn't receive code?</Text>
						<Text style={styles.resendOtpFontStyle}>Resend OTP</Text>
					</View>
				</View>
					</View>
		</View>
	);
};

export default OtpView;
