import { colors, fonts, spacing } from '@src/utils/constants';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	root: {
		backgroundColor: colors.white,
		flex: 1,
	},
	main: {
		marginTop: spacing.top_spacing
	},
	forgetPassTxt: {
		...fonts.quicksandRegular12,
		color: colors.gold,
		textDecorationColor: colors.gold,
		textDecorationLine: 'underline',
		marginTop: spacing.horizonatl_spacing,
		marginBottom: spacing.top_spacing,
	},
	wrapper:{
		flexGrow:1
	},
	skipWrapper: {
		flex: 1,
		alignItems: 'flex-end',
		justifyContent: 'flex-end'
	},
	skipText:{
		...fonts.quicksandRegular14,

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
	}
});
export default styles;