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
	inputBox:{
		borderWidth:1,
		bordercolor: colors.black,
	},
	nameFontStyle:{
		...fonts.quicksandSemiBold14,
		color: colors.black,
	},
	marginContainer:{
		marginHorizontal:widthToDp(5)
	},
	headerFontStyle:{
		flexDirection:"row",
		alignItems: "center",
		justifyContent: "space-between",
		marginHorizontal:widthToDp(5),
		marginTop:heightToDp(2)
	},
	contactUsFontStyle:{
		...fonts.quicksandSemiBold14,
		color: colors.black,
	},
	needHelpFontStyle:{
		...fonts.quicksandSemiBold12,
		color: colors.black,
	},
	extenalMessageStyle:{
		height:heightToDp(15),
		alignItems: 'baseline',
		borderWidth:1,
		bordercolor: colors.black,
		backgroundColor:colors.white
	}
	
});
export default styles;