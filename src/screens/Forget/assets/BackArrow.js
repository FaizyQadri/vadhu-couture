import * as React from "react"
import Svg, { Path } from "react-native-svg"

const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={14.001}
    viewBox="4 4.999 16 14.001"
    {...props}
  >
    <Path
      d="M19 11H7.14l3.63-4.36a1.001 1.001 0 0 0-1.54-1.28l-5 6a1.19 1.19 0 0 0-.09.15c0 .05 0 .08-.07.13A1 1 0 0 0 4 12a1 1 0 0 0 .07.36c0 .05 0 .08.07.13.026.052.056.102.09.15l5 6a1 1 0 0 0 1.41.13 1 1 0 0 0 .13-1.41L7.14 13H19a1 1 0 0 0 0-2Z"
      fill="#fff"
      fillRule="evenodd"
      data-name="Path 95"
    />
  </Svg>
)

export default SvgComponent