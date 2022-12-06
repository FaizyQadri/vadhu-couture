import { FlatList, Text, View } from 'react-native';
import React from 'react';
import styles from './home.styles';
import HomeHeader from './home-header';
import HomeBannersCard from './card/home-banners-card';
import CarosuelPherasCard from './card/carosuel-pheras-card';
import ProductBannerCard from './card/product-banner-card';

const HomeView = () => {
	const dots = [1, 2, 3];
	return (
		<FlatList data={[1]} renderItem={() => <View style={styles.root}>
			<HomeHeader />
			<View style={styles.freeShipping}>
				<Text style={styles.freeShipText}>
					{'FREE SHIPPING  ACROSS INDIA- SHOP NOW'}
				</Text>
				<View style={styles.absoltueWrapper} />
			</View>
			<HomeBannersCard />
			<View style={styles.indicator}>
				<View style={styles.activeIndicator} />
				{
					dots.map((_, index) => {
						return (
							<View key={index} style={styles.inactiveIndicator} />
						);
					})
				}
			</View>
			<CarosuelPherasCard />
			<ProductBannerCard />
			<CarosuelPherasCard />
		</View>} />

	);
};

export default HomeView;
