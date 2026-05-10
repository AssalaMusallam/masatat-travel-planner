import React from 'react'
import { AppBar, Toolbar, Grid } from '@material-ui/core'
import {  makeStyles } from '@material-ui/core/styles';
import './header.css';
import { Link } from "react-router-dom";
import ArrowBackIcon from '@material-ui/icons/ArrowBack';

import backa from'./backa.png'

const useStyles = makeStyles((theme) => ({
  
  
  logo: {
    height: 40,
    width: 30,
  },
  
  
   
   header:{
    backgroundColor:'#192b42',
     width:1610,
      flex: 1,
      // height:'100px',
     marginLeft: theme.spacing(0),
     
     
     
     
     
   },
    
}));

const HeaderSignup = () => {
  const classes = useStyles();

  return (
    <AppBar position="static" color="inherit"   className={classes.header} elevation={0}>
      <Toolbar  >

          <Grid className={classes.imge}>
          <a href="http://localhost:3000/Rigester">
              <img
                        src={backa}
                        className={classes.logo}
                        alt="logo"
                        
                      />
                      
                  </a>

          </Grid>
          <Grid>
            
          </Grid>
          

          <Grid item container  className={classes.typographyStyleitem} sm={11} xs={12} direction="row-reverse" justify="center" alignItems="center">
          
          
            
            <a className='typographyStyle12' elevation={0} > Trip Details</a>
            
              
          
          </Grid>
          
        </Toolbar>
  
      </AppBar>

        
          
          
          
            
    

  )
}

export default HeaderSignup;