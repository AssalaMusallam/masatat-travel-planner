import React from 'react'
import { AppBar, Toolbar, Grid } from '@material-ui/core'
import {  makeStyles } from '@material-ui/core/styles';
import './header.css';
import { Link } from "react-router-dom";

import backa from'./arrow.png'



const useStyles = makeStyles((theme) => ({
  
  
  logo: {
    height: 40,
    width: 40,
  },

  
  
   
   header:{
    backgroundColor: '#c4e5f735',
     width:1610,
      flex: 1,
     marginLeft: theme.spacing(0),
     
     
     
     
   },
   arrow:{
     paddingRight:10
   }
    
}));

const Header2 = () => {
  const classes = useStyles();

  return (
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
          
          
            <a className='typographyStyle9' elevation={0} href="http://localhost:3000/create"> Create a Trip</a>
            {/* <a className='typographyStyle2' elevation={0} href="http://localhost:3000/SignUp"> SignUp</a> */}
            <a className='typographyStyle91' elevation={0} > Register</a>
            
              
          
          </Grid>
          
        </Toolbar>
  
      </AppBar>

        
          
          
          
            
    

  )
}

export default Header2;