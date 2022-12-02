import { Text, TextInput, View } from 'react-native';
import React from 'react';
import styles from './Reset.styles';
import { colors, fonts } from 'utils/constants';
import GlobalTextInput from 'components/GlobalTextInput/GlobalTextInput';
import BackArrow from '../assets/BackArrow';
import GlobalButton from 'components/global.button/global.button';

const ResetView = () => {
	return (
		<View style={styles.root}>
			<View style={styles.forgetPasswordBackgroung}>
			
				<View style={styles.alignContainer}>
					<Text style={{...fonts.quicksandMedium24,color:colors.white}}>Reset Password</Text>
					<Text style={{...fonts.quicksandMedium15,color:colors.white,marginTop:10}}>Name: At least 9 characters with uppercase, lowercase letters</Text>
				</View>
		        <View style={styles.subContainer}>
					<View style={styles.containerMargin}>
			       <GlobalTextInput name="New Password"/>
			       <GlobalTextInput name="Confirm Password"/>

					</View>
					
					<View style={styles.marginHorizontalContainer}>
					<GlobalButton name="Reset"/>
					</View>
				</View>
					</View>
		</View>
	);
};

export default ResetView;
