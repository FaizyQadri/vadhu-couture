import { Text, TextInput, View } from 'react-native';
import React from 'react';
import styles from './Forget.styles';
import { colors, fonts } from 'utils/constants';
import GlobalTextInput from 'components/GlobalTextInput/GlobalTextInput';
import BackArrow from '../assets/BackArrow';
import GlobalButton from 'components/global.button/global.button';

const ForgetView = () => {
	return (
		<View style={styles.root}>
			<View style={styles.forgetPasswordBackgroung}>
				<View style={styles.marginContainer}>
					<BackArrow/>
				</View>
				<View style={styles.alignContainer}>
					<Text style={{...fonts.quicksandMedium24,color:colors.white}}>Forgot Password</Text>
					<Text style={{...fonts.quicksandMedium15,color:colors.white,marginTop:10}}>Enter your Mobile No</Text>
				</View>
		        <View style={styles.subContainer}>
					<View style={styles.containerMargin}>
			       <GlobalTextInput />
					</View>
					<View style={styles.marginHorizontalContainer}>
					<GlobalButton name="Send"/>
					</View>
				</View>
					</View>
		</View>
	);
};

export default ForgetView;
