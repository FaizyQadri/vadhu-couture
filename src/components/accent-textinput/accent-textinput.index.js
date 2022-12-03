import { TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import styles from './accent-textinput.styles';
import PropTypes from 'prop-types';
import { colors } from '@utils/constants';
import EyeClose from '@assets/svg/EyeClose';
import EyeOpen from '@assets/svg/EyeOpen';

const AccentTextInput = ({
	value = '',
	placeholder = 'placeholder',
	maxLength,
	onChangeText = () => { },
	keyboardType = 'default',
	secureTextEntry,
	showPassword,
	onShowPassword = () => null,
	showEye,
	name,
	...props
}) => {
	return (
		<React.Fragment>
			<View style={[styles.textinputConatiner]}>
				<TextInput
					style={styles.textinputWrapper}
					secureTextEntry={secureTextEntry}
					value={value}
					name={name}
					maxLength={maxLength}
					onChangeText={text => onChangeText(name, text)}
					placeholder={placeholder}
					placeholderTextColor={colors.grayishBlue}
					keyboardType={keyboardType}
					{...props}
				/>
				{!!showEye && (
					<TouchableOpacity
						style={[styles.eye]}
						onPress={showPassword => onShowPassword(showPassword)}>
						{showPassword ? <EyeOpen /> : <EyeClose />}
					</TouchableOpacity>
				)}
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
};
export default AccentTextInput;
