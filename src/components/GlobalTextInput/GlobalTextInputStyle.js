import { colors, fonts, heightToDp } from '@src/utils/constants';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	textInput: {
		width: '100%',
		height: heightToDp(5.5),
		borderColor:colors.black_ripple_color,
        borderRadius:5,
		backgroundColor: "rgba(172,132,0,0.058823529411764705 )",
		paddingHorizontal: heightToDp(3),
		marginVertical: heightToDp(1.5),
		color:colors.black,
		...fonts.quicksandSemiBold14
	},
});
export default styles;