import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import styles from './global.styles';
const GlobalButton = ({name = "",externalstyle}) => {
	return (
	<View>
	<TouchableOpacity style={{...styles.buttonContainer,...externalstyle}}> 
        <Text style={styles.buttonText}>{name}</Text>
    </TouchableOpacity>
     </View>	
	);
};

export default GlobalButton;
