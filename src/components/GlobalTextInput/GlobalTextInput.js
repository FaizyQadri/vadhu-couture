import { Text, TextInput, View } from 'react-native';
import React from 'react';
import styles from './GlobalTextInputStyle';
const GlobalTextInput = ({name = "Enter your mobile number"}) => {
	return (
			<View>
				<TextInput
					placeholder={name}
					style={styles.textInput} />
                    </View>	
	);
};

export default GlobalTextInput;
