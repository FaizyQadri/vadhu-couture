import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const BagIcon = (props) => (
	<Svg
		xmlns="http://www.w3.org/2000/svg"
		width={7.435}
		height={8.517}
		viewBox="0 0 7.435 8.517"
		{...props}
	>
		<Path
			data-name="Icon awesome-shopping-bag"
			d="M5.727 2.737v-.508a2.01 2.01 0 1 0-4.02 0v.507H.2v4.313a1.262 1.262 0 0 0 1.256 1.268h4.523a1.262 1.262 0 0 0 1.256-1.268V2.737Zm-3.015-.508a1.005 1.005 0 1 1 2.01 0v.507h-2.01Zm2.512 1.9a.381.381 0 1 1 .377-.38.379.379 0 0 1-.376.383Zm-3.015 0a.381.381 0 1 1 .377-.38.379.379 0 0 1-.376.383Z"
			fill="none"
			stroke="#000"
			strokeWidth={0.4}
		/>
	</Svg>
);

export default BagIcon;
