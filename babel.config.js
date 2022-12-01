module.exports = {
	presets: ['module:metro-react-native-babel-preset'],
	plugins: [
		'react-native-reanimated/plugin',
		[
			'module-resolver',
			{
				root: ['./src/'],
				alias: {
					'@src': './src',
					'@assets': './src/assets',
					'@components': './src/components',
					'@redux': './src/redux',
					'@routes': './src/routes',
					'@screens': './src/screens',
					'@services': './src/services',
					'@utils': './src/utils',
				}
			}
		]

	]
};
	