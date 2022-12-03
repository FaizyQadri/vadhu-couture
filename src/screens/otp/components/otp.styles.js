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
	appVersionWrapper: {
		justifyContent: 'flex-end',
		alignItems: 'center',
		flex: 1,
		bottom: 30,
	},
	textInput: {
		width: '100%',
		height: heightToDp(7),
		borderWidth: .9,
		borderColor: colors.black_ripple_color,
		backgroundColor: colors.lightGray,
		paddingHorizontal: heightToDp(3),
		marginVertical: heightToDp(1.5),
		color: colors.black,
		...fonts.quicksandMedium14
	},
	appVersionTxt: {
		color: colors.grayishBlue,
	},
	forgetPasswordBackgroung: {
		flex: 1,
		backgroundColor: colors.strongRed
	},
	subContainer: {
		flex: 1,
		backgroundColor: colors.white,
		borderTopLeftRadius: widthToDp(12),
		borderTopRightRadius: widthToDp(12)

	},
	alignContainer: {
		flex: 0.2,
		marginHorizontal: heightToDp(2),
		marginVertical: heightToDp(5)
	},
	containerMargin: {
		marginTop: heightToDp(4),
		marginHorizontal: widthToDp(4)
	},
	marginContainer: {
		marginTop: heightToDp(3),
		marginBottom: heightToDp(5),
		marginHorizontal: heightToDp(2)
	},
	marginHorizontalContainer: {
		marginHorizontal: widthToDp(9),
		marginTop: heightToDp(3.5)
	},
	marginVerticalStyle: {
		marginVertical: heightToDp(2)
	},
	receiveCodeFontStyle: {
		...fonts.quicksandSemiBold15,
		color: colors.darkGray
	},
	resendOtpFontStyle: {
		...fonts.quicksandSemiBold15,
		color: colors.gold,
		textDecorationLine: 'underline',
		marginTop: heightToDp(1)
	},
	alignItemCenter:{
		alignItems:"center",
		marginTop:heightToDp(5)
	},
	otpBoxContaineir:{
		height:widthToDp(15),
		width:widthToDp(15),
		borderRadius:widthToDp(1),
		backgroundColor:colors.ue_red + 10,
		marginHorizontal:widthToDp(4)

		
	},
	otpAlignContainer:{
		flexDirection:"row",
		alignItems:"center",
		justifyContent:"center",
	},
	timerFontStyle:{
		...fonts.quicksandSemiBold15,
		color:colors.darkGray	,
		marginTop:widthToDp(4),
		marginRight:widthToDp(3)
	}
});
export default styles;