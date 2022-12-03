import { StyleSheet } from 'react-native';
import { colors, fonts, heightToDp, spacing, widthToDp, } from '@utils/constants';

const styles = StyleSheet.create({
	root: {
		flex: 1,
		backgroundColor: colors.white
	},
	freeShipping: {
		marginHorizontal: spacing.horizonatl_spacing,
		alignItems: 'center',
		justifyContent: 'center',
		marginVertical: spacing.top_spacing,
		height: heightToDp(3)
	},
	freeShipText: {
		...fonts.greycliffcfMedium10,
		color: colors.black,
	},
	absoltueWrapper: {
		position: 'absolute',
		width: '100%',
		height: '100%',
		backgroundColor: colors.gold,
		opacity: .5,
		zIndex: -1,
	},
	homeBannerConntainer: {
		paddingHorizontal: spacing.horizonatl_spacing,
		// width: Math.round(heightToDp(44.8)),
		width: '100%',
		height: Math.round(heightToDp(44.8))
	},
	bannerImage: {
		width: '100%',
		height: '100%',
	},
	indicator: {
		marginVertical: spacing.top_spacing,
		alignItems: 'center',
		justifyContent: 'center',
		flexDirection: 'row'
	},
	activeIndicator: {
		backgroundColor: colors.gold,
		height: widthToDp(2),
		width: widthToDp(6),
		borderRadius: widthToDp(2) / 2,
		marginHorizontal: widthToDp(1)
	},
	inactiveIndicator: {
		backgroundColor: colors.gold,
		opacity: .5,
		width: widthToDp(2),
		height: widthToDp(2),
		borderRadius: widthToDp(2) / 2,
		marginHorizontal: widthToDp(1)
	},
	carosuelBannerHeaderContainer: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center'
	},
	carosuelPherasCardContainer: {
		paddingHorizontal: spacing.horizonatl_spacing,
	},
	carosuelTitle: {
		...fonts.greycliffcfRegular14,
		color: colors.black
	},
	carosuelSeeAllTxt: {
		...fonts.greycliffcfRegular14,
		color: colors.gold
	}
});

export default styles;