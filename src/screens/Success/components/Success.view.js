import { Image, Text, TextInput, View } from 'react-native';
import React from 'react';
import styles from './Success.styles';
import GlobalButton from 'components/global.button/global.button';

const SuccessView = () => {
	return (
		<View style={styles.root}>
	     <View style={styles.alignmentContainer}>
			<Image source={require(".././assets/success.png")} style={styles.successImageContainer} resizeMode="contain"/>
			<Text style={styles.successFontStyle}>SUCCESS!</Text>
			<Text style={styles.passwordFontSyle}>Your password has been Reset!</Text>
			<View style={styles.marginHorizontalContainer}>
					<GlobalButton name="Login" externalstyle={styles.buttonStyle}/>
					</View>
		 </View>
		</View>
	);
};

export default SuccessView;
