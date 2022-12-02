import { StyleSheet } from 'react-native';
import { colors, fonts, heightToDp, size, spacing, widthToDp } from '@utils/constants';

const styles = StyleSheet.create({
	textinputConatiner:{
		backgroundColor: colors.lightGray,
		width: '100%',
		height: size.accentBtnHeight,
		borderColor: colors.black_ripple_color,
		borderWidth: .6,
		borderRadius: 2,
		paddingHorizontal: spacing.horizonatl_spacing,
		marginVertical: spacing.vertical_spacing,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	textinputWrapper:{
		flex: 1,
		...fonts.quicksandRegular12,
		width: '100%',
		backgroundColor: colors.lightGray,
		color: colors.black,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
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
});

export default styles;