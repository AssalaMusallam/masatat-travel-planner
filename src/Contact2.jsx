import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


import { faFacebook, faTwitter } from "@fortawesome/free-brands-svg-icons";

import InstagramIcon from '@material-ui/icons/Instagram';
import FacebookIcon from '@material-ui/icons/Facebook';
import YouTubeIcon from '@material-ui/icons/YouTube';
import TwitterIcon from '@material-ui/icons/Twitter';
import './header.css'


import React, { useState } from "react";
// import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {Grid} from '@material-ui/core'
import './Contact.css';
import contact from './contact.png';

function Contact() {
    return (
        <div className='back'>
            <Grid className="contact">
                <div className ="contact3"> Contacts </div>
                <div className ="contact4"> Feel free to contact us if you have any questions related to our tours, custom packages, or special offers.</div>
                <div className="contact2">
                    <h3 className ="contact3">Hours</h3>
                    <p  className="contact5">Monday - Saturday: 11 AM - 9 PM </p>              

                </div>
                <div className="contact2">
                    <h3 className ="contact3">Skype</h3>
                    <p className="contact5">pal-masart.skype</p>

                </div>
                <div className="contact2">
                    <h3 className ="contact3">Contacts</h3>
                    <div className="contact6">
                    <p  className="contact5">+1 (234) 567 89 00 </p>
                <p className="contact5"> pal-masart@email.com</p>
                </div>
                </div>
                <div className="contact8">
                <div>
                <a className='typographyStyle8'  elevation={0} href="https://www.facebook.com/Pal-Masarat-109164008104048/"> <FacebookIcon  > </FacebookIcon></a>
                <a  className='typographyStyle8' elevation={0} href="https://www.instagram.com/palmasarat21/?fbclid=IwAR2gxuutGMLoyW_1eEFmfCXekUUgCDZPU3sXUiussFcgNcRtsixs-dJk7JM"> <InstagramIcon  > </InstagramIcon></a>
                <a  className='typographyStyle8' elevation={0} href="https://www.youtube.com/"> <YouTubeIcon  > </YouTubeIcon></a>
                <a  className='typographyStyle8' elevation={0} href="https://www.twitter.com/"> <TwitterIcon  > </TwitterIcon></a>

                </div>
                </div>


                <Grid container direction="column" justifyContent="space-around" alignItems="center">
                <Grid item>
                <img
                src={contact}
                className="imag"
                alt="logo"
                />
            
                </Grid>
                
            </Grid>

            </Grid>
        </div>
        

    );
}


export default Contact;