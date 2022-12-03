import { TextInput, TouchableOpacity, View } from 'react-native';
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
					placeholderTextColor={placeholderTextColor}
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
				<View style={{
					position: 'absolute',
					width: '100%',
					height: '100%',
					backgroundColor: colors.gold,
					opacity: .18,
					zIndex: -1,
				}} />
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
