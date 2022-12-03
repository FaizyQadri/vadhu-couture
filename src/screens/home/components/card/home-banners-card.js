import { Image,  View } from 'react-native';
import React from 'react';
import { Images } from '@utils/constants';
import styles from '../home.styles';

const HomeBannersCard = () => {
	return (
		<View style={styles.homeBannerConntainer}>
			<Image
				source={Images.banner}
				style={styles.bannerImage}
				resizeMode='cover'
				resizeMethod='resize'
			/>
		</View>
	);
};

export default HomeBannersCard;

