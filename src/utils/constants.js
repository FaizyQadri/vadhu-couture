import { createRef } from 'react';
import { Dimensions, PixelRatio } from 'react-native';
const { height, width } = Dimensions.get('window');

const widthToDp = (value) => {
	return PixelRatio.roundToNearestPixel(width * value) / 100;
};

const heightToDp = (value) => {
	return PixelRatio.roundToNearestPixel(height * value) / 100;
};

// colors 
const colors = {
	white: '#FFFFFF',
	black: '#000000',
	strongRed: '#B90004',
	gold: '#AC8400',
	darkGray: '#636363',
	lightGray: '#FAFAFA',
	grayishBlue:'#727D8D',
	grey: '#707070',
	platinum: '#E4E4E4',
	black_ripple_color: 'rgba(0,0,0,0.2)',
	antiFlashWhite: '#F0F0F0',
	lotion: '#FAFAFA',
	seaShell: '#F1F6FB',
	gainsboro: '#DCDCDC',
};

const spacing = {
	horizonatl_spacing: Math.round(widthToDp(2)),
};

// fonts
const getFonts = (fontSize, fontFamily) => ({
	fontSize: Math.round(widthToDp(fontSize)),
	fontFamily,
});

const fonts = {
	quicksandMedium14: getFonts(3.5, 'Quicksand-Medium'),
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
	constantRefs
};