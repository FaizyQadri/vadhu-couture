import { FlatList, Image, StyleSheet, View } from 'react-native';
import React from 'react';
import { heightToDp, Images, spacing, } from '@utils/constants';
const banner = [
	Images.banner2,
	Images.banner3
];
const ProductBannerCard = () => {
	return (
		<View style={styles.main}>
			<FlatList
				data={banner}
				renderItem={({ item }) => {
					return (
						<Image
							source={item}
							resizeMode='contain'
							style={styles.bannerLogo}
						/>
					);
				}}
				ItemSeparatorComponent={() => <View style={styles.itemSeprator} />}
			/>
		</View>
	);
};

export default ProductBannerCard;

const styles = StyleSheet.create({
	main: {
		paddingHorizontal: spacing.horizonatl_spacing,
		marginBottom: spacing.horizonatl_spacing,
	},
	bannerLogo: {
		width: '100%',
		height: heightToDp(15),
		borderWidth: 1,
	},
	itemSeprator: {
		marginTop: 10
	}
});