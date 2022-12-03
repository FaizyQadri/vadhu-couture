import { useNavigation } from '@react-navigation/native';

// const navigation = useNavigation();
const useLogin = () => {
	const navigation = useNavigation();
	const onForget = ()=>navigation.navigate('ForgetScreen');
	const onPress = (screenName)=> navigation.navigate(screenName);
	return {
		onForget,
		onPress
	};
};


const useOtp = () => {
	const navigation = useNavigation();
	const onOtp = ()=>navigation.navigate('OtpScreen');
	return {
		onOtp
	};
};
export {
	useLogin
};