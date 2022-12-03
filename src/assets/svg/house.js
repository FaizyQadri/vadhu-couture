import * as React from "react"
import Svg, { G, Path } from "react-native-svg"

const HouseSvg = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={31}
    height={30}
    viewBox="343 16.95 31 30"
    {...props}
  >
    <G data-name="CompositeLayer">
      <G data-name="Group 37">
        <Path
          d="M343 31.9a15.5 15 0 1 1 0 .1z"
          fill="#f2ebd6"
          fillRule="evenodd"
          data-name="Ellipse 11"
        />
      </G>
      <Path
        d="M356.814 38.186v-4.124h3.372v4.124h3.428V32h2.192l-7.306-6.186L351.194 32h2.192v6.186h3.428Z"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth={0.6}
        stroke="#000"
        fill="transparent"
        data-name="Icon ionic-md-home"
      />
    </G>
  </Svg>
)

export default HouseSvg
