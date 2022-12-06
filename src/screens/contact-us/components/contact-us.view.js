import { Text,  View } from 'react-native';
import React from 'react';
import styles from './contact-us.styles';
import BackArrow from '@assets/svg/black-back-arrow';
import AccentButton from '@components/accent-button/accent-button.index';
import AccentTextInput from '@components/accent-textinput/accent-textinput.index';
import HouseSvg from '@assets/svg/house';
import { heightToDp } from '@utils/constants';


const ContactUsView = () => {
	return (
		<View style={styles.root}>
				<View style={styles.headerFontStyle}>
					<BackArrow />
					<Text style={styles.contactUsFontStyle}>Contact Us</Text>
					<HouseSvg />
				</View>
<View style={{...styles.marginContainer,marginTop:heightToDp(4) ,marginBottom:heightToDp(4)}}>
				<Text style={styles.needHelpFontStyle}>Need help? Fill out the below details and we will reach out to you</Text>
</View>

<View style={{flex: 1}}>
				<View style={styles.main}>
					<View style={{...styles.marginContainer,marginBottom:heightToDp(2.5)}}>
                <Text style={styles.nameFontStyle}>Name*</Text>
				<AccentTextInput placeholder='Enter your mobile number' externalStyle={styles.inputBox}/>
					</View>

					<View style={{...styles.marginContainer,marginBottom:heightToDp(2.5)}}>
                <Text style={styles.nameFontStyle}>Mobile Number*</Text>
				<AccentTextInput placeholder='Enter your mobile number' externalStyle={styles.inputBox} countryCode={"+91"}/>
					</View>

					<View style={{...styles.marginContainer,marginBottom:heightToDp(2.5)}}>
                <Text style={styles.nameFontStyle}>E-mail*</Text>
				<AccentTextInput placeholder='Enter your E-mail ID' externalStyle={styles.inputBox}/>
					</View>

					<View style={{...styles.marginContainer,marginBottom:heightToDp(2.5)}}>
                <Text style={styles.nameFontStyle}>Message</Text>
				<AccentTextInput placeholder='Message' externalStyle={styles.extenalMessageStyle} inputExternalStyle={styles.inputMessageStyle}/>
					</View>
</View>
				<AccentButton title={'Submit'} />
			</View>
		
			
		</View>
	);
};

export default ContactUsView;
