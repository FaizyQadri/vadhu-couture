import { createRef } from 'react';
import { Dimensions, PixelRatio } from 'react-native';
const { height, width } = Dimensions.get('window');

const widthToDp = (value) => {
	return PixelRatio.roundToNearestPixel(width * value) / 100;
};

const heightToDp = (value) => {
	return PixelRatio.roundToNearestPixel(height * value) / 100;
};

const Images = {
	saatPherasLogo: require('@assets/images/saat_pheras_logo.png'),
	success: require('@assets/images/success.png')
};

// colors 
const colors = {
	white: '#FFFFFF',
	black: '#000000',
	ue_red: '#B90004',
	gold: '#AC8400',
	darkGray: '#636363',
	lightGray: '#FAFAFA',
	grayishBlue: '#727D8D',
	grey: '#707070',
	platinum: '#E4E4E4',
	black_ripple_color: 'rgba(0,0,0,0.2)',
	antiFlashWhite: '#F0F0F0',
	lotion: '#FAFAFA',
	seaShell: '#F1F6FB',
	gainsboro: '#DCDCDC',
};

const spacing = {
	horizonatl_spacing: Math.round(widthToDp(4)),
	vertical_spacing: Math.round(heightToDp(1.2)),
	top_spacing: Math.round(heightToDp(2))
};

const size = {
	accentBtnHeight: Math.round(heightToDp(6)),
	accentBtnRadius: Math.round(widthToDp(3)),
	loginBorderRadius: Math.round(widthToDp(12.8))
};

// fonts
const getFonts = (fontSize, fontFamily) => ({
	fontSize: Math.round(widthToDp(fontSize)),
	fontFamily,
});

const fonts = {
	quicksandRegular12: getFonts(3, 'Quicksand-Regular'),
	quicksandRegular14: getFonts(3.5, 'Quicksand-Regular'),
	quicksandMedium14: getFonts(3.5, 'Quicksand-Medium'),
	quicksandBold12: getFonts(3, 'Quicksand-Bold'),
	quicksandSemiBold14: getFonts(3.5, 'Quicksand-SemiBold'),
	quicksandSemiBold15: getFonts(3.6, 'Quicksand-SemiBold'),
	quicksandMedium15: getFonts(3.6, 'Quicksand-Medium'),
	quicksandMedium16: getFonts(3.9, 'Quicksand-Bold'),
	quicksandMedium24: getFonts(5.5, 'Quicksand-SemiBold'),

};

// refs
const constantRefs = {
	navigationRef: createRef(null)
};

export {
	widthToDp,
	heightToDp,
	colors,
	spacing,
	fonts,
	size,
	Images,
	constantRefs
};