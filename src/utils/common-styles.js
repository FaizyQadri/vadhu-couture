const { StyleSheet } = require('react-native');
const { colors, spacing } = require('./constants');

const commonStyles = StyleSheet.create({
	root: {
		backgroundColor: colors.white,
		flex: 1,
		paddingHorizontal: spacing.horizonatl_spacing
	}
});

export default commonStyles;