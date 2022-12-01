import { colors, fonts, heightToDp } from '@src/utils/constants';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	root: {
		backgroundColor: colors.white,
		flex: 1,
	},
	main: {
		flex: 2,
	},
	appVersionWrapper: {
		justifyContent: 'flex-end',
		alignItems: 'center',
		flex: 1,
		bottom: 30,
	},
	textInput: {
		width: '100%',
		height: heightToDp(7),
		borderWidth:.9,
		borderColor:colors.black_ripple_color,
		backgroundColor: colors.lightGray,
		paddingHorizontal: heightToDp(3),
		marginVertical: heightToDp(1.5),
		color:colors.black,
		...fonts.quicksandMedium14
	},
	appVersionTxt: {
		color: colors.grayishBlue,
	}
});
export default styles;