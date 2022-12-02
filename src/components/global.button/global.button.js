import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import styles from './global.styles';
const GlobalButton = ({name = ""}) => {
	return (
	<View>
	<TouchableOpacity style={styles.buttonContainer}> 
        <Text style={styles.buttonText}>{name}</Text>
    </TouchableOpacity>
     </View>	
	);
};

export default GlobalButton;
