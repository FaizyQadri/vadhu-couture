import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import styles from './accent-button.styles';
import { colors } from '@utils/constants';

const AccentButton = ({
	title,
	onPress,
	btnStyle,
	loader = false,
	loaderStyle = {},
	...props
}) => {
	return (
		<View style={styles.btnWrapper}>
			<TouchableOpacity onPress={onPress} style={[styles.btnContainer, btnStyle]}
				disabled={loader ? true : false}
				{...props}>
				{loader ? (
					<ActivityIndicator
						style={[styles.loader, loaderStyle]}
						size={'small'}
						color={colors.white}
					/>
				) : (
					<Text style={[styles.btnTextColor]}>{title}</Text>
				)
				}
			</TouchableOpacity>
		</View>
	);
};

AccentButton.propTypes = {
	title: PropTypes.string,
	onPress: PropTypes.func,
	btnStyle: PropTypes.object,
	loader: PropTypes.bool,
	loaderStyle: PropTypes.object,

};
export default AccentButton;
