import { colors, fonts, heightToDp, widthToDp } from '@src/utils/constants';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	buttonContainer: {
		width: '100%',
		height: heightToDp(5),
		borderColor:colors.black_ripple_color,
        borderRadius:widthToDp(2),
		backgroundColor: colors.ue_red,
        alignItems:"center",
        justifyContent:"center",
	},
    buttonText:{
        ...fonts.quicksandSemiBold14,
        color:colors.white
    }
});
// ...fonts.quicksandSemiBold14

export default styles;