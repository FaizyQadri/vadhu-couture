import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const SearchIcon = (props) => (
	<Svg
		xmlns="http://www.w3.org/2000/svg"
		width={14.956}
		height={14.744}
		viewBox="0 0 14.956 14.744"
		fill={'#000000'}
		{...props}
	>
		<Path
			data-name="Icon ionic-ios-search"
			d="m14.781 13.677-4.16-4.138a5.81 5.81 0 0 0 1.3-3.666 5.964 5.964 0 1 0-5.963 5.877 6 6 0 0 0 3.759-1.313l4.132 4.111a.647.647 0 0 0 .9.023.629.629 0 0 0 .032-.894Zm-8.818-3.19a4.687 4.687 0 0 1-3.311-1.351 4.559 4.559 0 0 1 0-6.518 4.731 4.731 0 0 1 6.621 0 4.559 4.559 0 0 1 0 6.518 4.687 4.687 0 0 1-3.31 1.351Z"
		/>
	</Svg>
);

export default SearchIcon;
