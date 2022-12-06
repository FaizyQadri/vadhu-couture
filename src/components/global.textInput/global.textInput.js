import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import styles from './global.textInput.style';
import { heightToDp } from '@utils/constants';
const GlobalTextInput = ({ name = "Enter your mobile number", leftSvg = null, rigthSvg = null, onpress={}, externalStyle }) => {
	return (
		<View style={{ ...styles.textInput, ...externalStyle, paddingHorizontal: typeof leftSvg != "undefined" ? 0 : heightToDp(3), }}>
			<View style={{ ...styles.marginLeft }}>
				{leftSvg}
			</View>
			<View style={{ flex: 1 }}>
				<TextInput
					placeholder={name}
				/>
			</View>
			<View style={{zIndex:100}}>
			<TouchableOpacity
				onPress={onpress}
				style={{ ...styles.marginRight }}>
				{rigthSvg}
			</TouchableOpacity>
					</View>
		</View>
	);
};

export default GlobalTextInput;
