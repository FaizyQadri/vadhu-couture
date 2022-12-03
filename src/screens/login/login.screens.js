import React from 'react';
import LoginView from './components/login.view';
import { useLogin } from './login.hooks';

const LoginScreen = () => {
	const {onForget,onPress}= useLogin();
	return <LoginView onForget={onForget} onPress={onPress}/>;
};

export default LoginScreen;
