import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { colors, fonts, Images, spacing, width as SCREEN_WIDTH, widthToDp } from '@utils/constants';
import BagIcon from '@assets/svg/bag-icon';


const iconSize = { width: '50%', height: '50%' };
const shopIconSize = Math.round(widthToDp(7));
const PherasProductCard = () => {
	return (
		<View style={styles.root}>
			<Image
				source={Images.product}
				resizeMode='stretch'
				style={styles.productImage}
			/>
			<View style={styles.bagIconContainer}>
				<Pressable style={styles.bagIconWrapper}>
					<BagIcon {...iconSize} />
				</Pressable>
				{/* <View style={styles.goldWrapper} /> */}
			</View>
			<View style={styles.empty}>
				<Text style={styles.productTitle}>{'Lilac Striped Tiered'}</Text>
				<View style={styles.priceConatiner}>
					<Text style={styles.productCurrentPrice}>{'Rs. 1920'}</Text>
					<Text style={styles.previousPrice}>{'Rs. 2360'}</Text>
					<Text style={styles.discount}>{'30% OFF'}</Text>
				</View>
			</View>
		</View>
	);
};

export default PherasProductCard;

const styles = StyleSheet.create({
	root: {
		width: SCREEN_WIDTH / 2.5, marginVertical: spacing.horizonatl_spacing
	},
	productImage: {
		width: '100%',
		height: 200
	},
	empty: {
		paddingTop: widthToDp(1)
	},
	productTitle: {
		...fonts.greycliffcfMedium12,
		color: colors.black
	},
	priceConatiner: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between'
	},
	productCurrentPrice: {
		...fonts.greycliffcfDemiBold12,
		color: colors.black
	},
	previousPrice:{
		...fonts.greycliffcfMedium10,
		color: colors.grey ,
		textDecorationColor:colors.grey,
		textDecorationLine:'line-through'
	},
	discount: {
		...fonts.greycliffcfMedium10,
		color: colors.gold
	},
	bagIconContainer: {
		flexDirection: 'row',
		position: 'absolute',
		right: 7,
		top: 7,
		width: shopIconSize,
		height: shopIconSize,
		borderRadius: shopIconSize / 2,
		backgroundColor: colors.white,
	},
	bagIconWrapper: {
		justifyContent: 'center',
		alignItems: 'center',
		height: shopIconSize,
		width: shopIconSize,
	},
});