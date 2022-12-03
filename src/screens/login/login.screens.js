import React from 'react';
import LoginView from './components/login.view';
import { useLogin } from './login.hooks';

const LoginScreen = () => {
	const {onForget}= useLogin();
	return <LoginView onForget={onForget}/>;
};

export default LoginScreen;
