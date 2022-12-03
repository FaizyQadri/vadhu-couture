import { colors, fonts, heightToDp, widthToDp } from '@src/utils/constants';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	textInput: {
		width: '100%',
		height: heightToDp(5.5),
		borderColor:colors.black_ripple_color,
        borderRadius:5,
		backgroundColor: "rgba(172,132,0,0.058823529411764705 )",
		marginVertical: heightToDp(1.5),
		color:colors.black,
		flexDirection:"row",
		alignItems: "center",
		...fonts.quicksandSemiBold14
	},
    indexStyle:{
        zIndex:100
    },
	marginLeft:{
		marginLeft:widthToDp(4),
		marginHorizontal:widthToDp(3)
	},
	marginRight:{
		marginRight:widthToDp(4),
		marginHorizontal:widthToDp(3)
	}
});
export default styles;