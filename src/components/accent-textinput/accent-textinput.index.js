import { TextInput, TouchableOpacity, View,Text } from 'react-native';
import React from 'react';
import styles from './accent-textinput.styles';
import PropTypes from 'prop-types';
import { colors } from '@utils/constants';
import EyeOpen from '@assets/svg/eye-open';
import EyeClose from '@assets/svg/eye-close';


const AccentTextInput = ({
	value = '',
	placeholder = 'placeholder',
	maxLength,
	onChangeText = () => { },
	keyboardType = 'default',
	secureTextEntry,
	showPassword,
	placeholderTextColor = colors.black,
	onShowPassword = () => null,
	externalStyle,
	inputExternalStyle,
	countryCode = '',
	showEye,
	name,
	...props
}) => {
	return (
		<React.Fragment>
			<View style={[styles.textinputConatiner,externalStyle]}>

				{
					countryCode  != '' ? 
						<View style={styles.alignmentContainer}>
							<Text style={styles.countryCodeFontStyle}>{countryCode}</Text>
							<View style={[styles.verticalLine]}></View>
						</View>
						:
						null				
				}
				<View style={{
					flexDirection:'row',
					justifyContent:'space-between'
				}}>
					<TextInput
						style={{...styles.textinputWrapper,...inputExternalStyle}}
						secureTextEntry={secureTextEntry}
						value={value}
						name={name}
						maxLength={maxLength}
						onChangeText={text => onChangeText(name, text)}
						placeholder={placeholder}
						placeholderTextColor={placeholderTextColor}
						keyboardType={keyboardType}
						{...props}
					/>
					{!!showEye && (
						<TouchableOpacity
							activeOpacity={1}
							style={[styles.eye]}
							onPress={showPassword => onShowPassword(showPassword)}>
							{showPassword ? <EyeOpen /> : <EyeClose />}
						</TouchableOpacity>
					)}
				</View>	
			</View>
		</React.Fragment>
	);
};

AccentTextInput.propTypes = {
	value: PropTypes.string,
	placeholder: PropTypes.string,
	name: PropTypes.string,
	onChangeText: PropTypes.func,
	secureTextEntry: PropTypes.bool,
	keyboardType: PropTypes.string,
	maxLength: PropTypes.number,
	showEye: PropTypes.bool,
	showPassword: PropTypes.bool,
	onShowPassword: PropTypes.func,
	placeholderTextColor: PropTypes.string,
};
export default AccentTextInput;
