import { useNavigation } from '@react-navigation/native';

// const navigation = useNavigation();
const useLogin = () => {
	const navigation = useNavigation();
	const onForget = ()=>navigation.navigate('ForgetScreen');
	return {
		onForget
	};
};

export {
	useLogin
};