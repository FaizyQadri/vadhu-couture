import { colors, spacing } from '@src/utils/constants';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	root: {
		backgroundColor: colors.white,
		flex: 1,
	},
	main: {
		flex: 2,
		marginTop: spacing.vertical_spacing
	},
	appVersionWrapper: {
		justifyContent: 'flex-end',
		alignItems: 'center',
		flex: 1,
		bottom: 30,
	},
	appVersionTxt: {
		color: colors.grayishBlue,
	}
});
export default styles;