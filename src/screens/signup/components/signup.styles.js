import { colors, fonts, heightToDp, spacing, widthToDp } from '@src/utils/constants';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	root: {
		backgroundColor: colors.white,
		flex: 1,
	},
	wrapper:{
		flexGrow:1
	},
	main: {
		marginTop: spacing.top_spacing,
	},
	skipWrapper: {
		flex: 1,
		alignItems: 'flex-end',
		justifyContent: 'flex-end',
		marginVertical: spacing.top_spacing,
	},
	skipText: {
		...fonts.quicksandRegular14,
		marginVertical: spacing.top_spacing,
	},
	appVersionWrapper: {
		flex: .3,
		justifyContent: 'flex-end',
		alignItems: 'center',
		bottom: spacing.top_spacing,
	},
	appVersionTxt: {
		color: colors.grayishBlue,
		marginVertical: spacing.top_spacing,
	},
	termsTxt: {
		color: colors.black,
		...fonts.quicksandRegular12,
		flex: 1,
		textAlignVertical:'center'
	},
	termPrivacy: {
		...fonts.quicksandBold12,
		color: colors.black,
		textDecorationLine:'underline',
		textDecorationColor:colors.black
	},
	checkboxWrapper: {
		flexDirection: 'row',
		justifyContent: 'center',
		marginVertical:spacing.top_spacing,
		flex:1,
	},
	checkbox: {
		width: widthToDp(5),
		height: widthToDp(5),
		marginRight: widthToDp(2),
		transform:[{scale:1}],
	}
});
export default styles;