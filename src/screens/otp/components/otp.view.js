import { Text,  View } from 'react-native';
import React from 'react';
import styles from './otp.styles';
import { colors, fonts } from '@utils/constants';
import GlobalButton from '@components/global.button/global.button';


const OtpView = () => {
	return (
		<View style={styles.root}>
			<View style={styles.forgetPasswordBackgroung}>

				<View style={styles.alignContainer}>
					<Text style={{ ...fonts.quicksandMedium24, color: colors.white }}>OTP Verification </Text>
					<Text style={{ ...fonts.quicksandMedium15, color: colors.white, marginTop: 10 }}>Enter 4 digital verification code sent to your mobile number</Text>
				</View>
				<View style={styles.subContainer}>
					<View style={styles.containerMargin}>
						{/* <GlobalTextInput name="New Password" leftSvg={<BackArrow/>} rigthSvg={<BackArrow/>}  externalStyle={styles.marginVerticalStyle}/>
			       <GlobalTextInput name="Confirm Password" leftSvg={<BackArrow/>} rigthSvg={<BackArrow/>} externalStyle={styles.marginVerticalStyle}/> */}
						<View style={styles.otpAlignContainer}>
							<View style={{...styles.otpBoxContaineir,borderWidth:1,borderColor:colors.ue_red}}></View>
							<View style={styles.otpBoxContaineir}></View>
							<View style={styles.otpBoxContaineir}></View>
							<View style={styles.otpBoxContaineir}></View>
						</View> 
						<View style={{alignItems:'flex-end'}}>
							<Text style={styles.timerFontStyle}>0:20</Text>
						</View>
					</View>
					<View style={styles.marginHorizontalContainer}>
						<GlobalButton name="verify" />
					</View>
					<View style={styles.alignItemCenter}>
						<Text style={styles.receiveCodeFontStyle}>{'Didn\'t receive code?'}</Text>
						<Text style={styles.resendOtpFontStyle}>{'Resend OTP'}</Text>
					</View>
				</View>
			</View>
		</View>
	);
};

export default OtpView;
