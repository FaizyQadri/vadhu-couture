import { StyleSheet } from 'react-native';
import { colors, fonts, heightToDp, size, spacing, widthToDp } from '@utils/constants';

const styles = StyleSheet.create({
	textinputConatiner:{
		// backgroundColor: colors.gold,
		// opacity:.29,
		width: '100%',
		height: size.accentBtnHeight,
		// borderColor: colors.black_ripple_color,
		// borderWidth: .6,
		borderRadius: 2,
		marginVertical: spacing.vertical_spacing,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	textinputWrapper:{
		flex: 1,
		...fonts.quicksandRegular12,
		paddingHorizontal: spacing.horizonatl_spacing,
		width: '100%',
		color: colors.black,
		backgroundColor:colors.floralWhite,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	// textGoldenWrapper:{
	// 	position: 'absolute',
	// 	// width: '100%',
	// 	height: '100%',
	// 	backgroundColor: colors.gold,
	// 	opacity: .18,
	// 	zIndex: -1,
	// },
	mobile: {
		alignSelf: 'center',
		paddingRight: widthToDp(2),
		borderRightWidth: 0.7,
		borderRightColor: colors.black,
		marginRight: heightToDp(1),
	},
	mobileTxt: {
		...fonts.quicksandRegular12,
		alignSelf: 'center',
	},
	eye:{
		padding:spacing.horizonatl_spacing,
		backgroundColor:colors.floralWhite
	},
	countryCodeFontStyle:{
		...fonts.quicksandMedium14,
		color:colors.black
	},
	verticalLine:{
		height:heightToDp(3),
		width:1,
		backgroundColor:colors.grayishBlue,

	marginLeft:widthToDp(2)
	},
	alignmentContainer:{
		flexDirection:"row",
		alignItems:"center",
		marginLeft:widthToDp(6)
	}
});

export default styles;