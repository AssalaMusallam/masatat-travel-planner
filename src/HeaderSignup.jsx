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
    backgroundColor: '#192B42',
     width:1610,
      flex: 1,
     marginLeft: theme.spacing(0),
     
     
     
     
   },
 
    
}));

const HeaderSignup = () => {
  const classes = useStyles();

  return (
    <div >
      <AppBar position="static" color="inherit"  className={classes.header} elevation={0}>
        <Toolbar  >

            <Grid className={classes.imge}>
                <Link to="/">
                <img
                          src={backa}
                          className={classes.logo}
                          alt="logo"
                        />
                        
                    </Link>

            </Grid>
            <Grid>
              
            </Grid>
            

            <Grid item container  className={classes.typographyStyleitem} sm={11} xs={12} direction="row-reverse" justify="center" alignItems="center">
            
            
              
              <a className='typographyStyle12' elevation={0} > Sign Up</a>
              
                
            
            </Grid>
            
          </Toolbar>
    
        </AppBar>
      </div>

        
          
          
          
            
    

  )
}

export default HeaderSignup;