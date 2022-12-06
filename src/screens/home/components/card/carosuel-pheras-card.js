import {  FlatList, View } from 'react-native';
import React from 'react';
import CarosuelBannerHeader from '../carosuel-banner-header';
import styles from '../home.styles';
import PherasProductCard from './pheras-product-card';
import { spacing } from '@utils/constants';

const CarosuelPherasCard = () => {
	return (
		<View style={styles.carosuelPherasCardContainer}>
			<CarosuelBannerHeader title='SAAT PHERAS SE PHELE'/>
			<FlatList
				data={[1,2,3]}
				horizontal
				renderItem={()=><PherasProductCard/>}
				ItemSeparatorComponent={()=><View style={{paddingHorizontal:spacing.horizonatl_spacing}}/>}
			/>
		
		</View>
	);
};

export default CarosuelPherasCard;

