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

export {
	useLogin
};