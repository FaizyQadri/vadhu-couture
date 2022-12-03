import { Text, View } from 'react-native';
import React from 'react';
import styles from './home.styles';
import PropTypes from 'prop-types';

const CarosuelBannerHeader = ({title}) => {
	return (
		<View style={styles.carosuelBannerHeaderContainer}>
			<Text style={styles.carosuelTitle}>{title}</Text>
			<Text style={styles.carosuelSeeAllTxt}>{'See All'}</Text>
		</View>
	);
};
CarosuelBannerHeader.propTypes = {
	title: PropTypes.string
};
export default CarosuelBannerHeader;
