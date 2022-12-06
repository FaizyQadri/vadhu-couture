import { Image, Pressable, StyleSheet, View } from 'react-native';
import React from 'react';
import { colors, heightToDp, Images, size, spacing, widthToDp } from '@utils/constants';
import BellIcon from '@assets/svg/bell-icon';
import SearchIcon1 from '@assets/svg/search-icon1';

const iconSize = { width: '50%', height: '50%' };
const android_ripple = {
	borderless: false,
	foreground: true,
	color: colors.black_ripple_color,
	radius: size.buttoniconsize / 2,
};
const HomeHeader = () => {
	
	return (
		<View style={styles.headerConatiner}>
			<View style={styles.empty} />
			<View style={styles.logoConatiner}>
				<Image
					style={styles.logo}
					source={Images.saatPherasLogo}
					resizeMethod='resize'
					resizeMode='cover'
				/>
			</View>
			<View style={styles.rightIconWrapper}>
				<View style={styles.rightIconConatiner}>
					<Pressable style={styles.goldBtnWrapper}>
						<SearchIcon1 {...iconSize} />
					</Pressable>
					<View style={styles.goldWrapper} />
				</View>
				<View style={styles.rightIconConatiner}>
					<Pressable style={styles.goldBtnWrapper}
						android_ripple={android_ripple}>
						<BellIcon {...iconSize} />
					</Pressable>
					<View style={styles.goldWrapper} />
				</View>
			</View>
		</View>
	);
};

export default HomeHeader;

const styles = StyleSheet.create({
	headerConatiner: {
		flexDirection: 'row',
		alignItems: 'center',
		width: '100%',
		height: heightToDp(7),
		paddingHorizontal: spacing.horizonatl_spacing,
		// shadowColor: colors.black,
		// shadowOffset: {
		// 	width: 0,
		// 	height: 2,
		// },
		// shadowOpacity: 0.25,
		// shadowRadius: 3.84,
		// elevation: 5,
	},
	empty: {
		flex: 1
	},
	logoConatiner: {
		flex: 1,
		alignItems: 'center',
	},
	logo: {
		width: Math.round(widthToDp(32)),
		height: heightToDp(7),
		alignSelf: 'center',
	},
	rightIconWrapper: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'flex-end',
		justifyContent: 'flex-end',
	},
	rightIconConatiner: {
		flexDirection: 'row',
		marginLeft: widthToDp(3)
	},
	goldBtnWrapper: {
		justifyContent: 'center',
		alignItems: 'center',
		height: size.buttoniconsize,
		width: size.buttoniconsize,

	},
	goldWrapper: {
		position: 'absolute',
		width: size.buttoniconsize,
		height: size.buttoniconsize,
		borderRadius: size.buttoniconsize / 2,
		backgroundColor: colors.gold,
		opacity: .18,
		zIndex: -1,
	}
});