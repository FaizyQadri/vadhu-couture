import { StyleSheet } from 'react-native';
import { colors, fonts, size, spacing, } from '@utils/constants';



const styles = StyleSheet.create({
	btnWrapper: {
		paddingHorizontal: spacing.horizonatl_spacing,
		marginVertical:spacing.vertical_spacing
	},
	btnContainer: {
		backgroundColor: colors.ue_red,
		height: size.accentBtnHeight,
		width: '100%',
		borderRadius: size.accentBtnRadius,
		justifyContent: 'center',
		overflow: 'hidden',
	},
	btnTextColor: {
		color: colors.white,
		...fonts.quicksandMedium14,
		textAlign: 'center',
		includeFontPadding: false,
	}

});

export default styles;