import { colors, fonts, heightToDp, widthToDp } from '@src/utils/constants';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	root: {
		backgroundColor: colors.white,
		flex: 1,
	},
	main: {
		flex: 2,
	},
	successImageContainer: {
		height: 128,
		width: 128,
	},
	successFontStyle: {
		...fonts.quicksandMedium16,
		color: colors.black,
		marginVertical: heightToDp(2)
	},
	passwordFontSyle: {
		...fonts.quicksandSemiBold15
	},
	marginHorizontalContainer: {
		marginHorizontal: widthToDp(9),
		marginTop: heightToDp(7),
	},
	alignmentContainer: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
	},
	buttonStyle: {
		width: widthToDp(50)
	}
});
export default styles;