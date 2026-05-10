import React from "react";
import './About.css';
import { AppBar, Grid,Toolbar, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Header2 from "./Header2.jsx";
import pic1 from './pic1.png';
import pic2 from './pic2.png';
import pic3 from './pic3.png';
import pic4 from './pic4.png';
import { Link } from "react-router-dom";
import ArrowBackIcon from '@material-ui/icons/ArrowBack';
import Headerabout from './Headerabout.jsx'


const useStyles = makeStyles((theme) => ({

  arrow:{
    width:'20px',
    height: '20px'
  },
  Toolbar:{
    backgroundColor:'#011033',
  },
  imge:{
    display:'flex',
    
  }
  
}));

const About= () => {
  const classes = useStyles();
  return (
    <Grid item container >
      <Headerabout> </Headerabout>
       {/* <div item  className={classes.link} > 
       <AppBar className={classes.Toolbar}>
       <Toolbar  >

        <Grid item  className={classes.imge} >
            <Link to="/">
            <ArrowBackIcon className='arrow'></ArrowBackIcon>
                    
                </Link>
                <Typography   className='typographyStyle10'>
                  About
                </Typography>
        </Grid>
      </Toolbar>
      </AppBar> */}
           
              
            {/* </div> */}
          
             
                      
                 
            <Grid  justifyContent="space-around" alignItems="center" className='About'  >
    
        <Grid container direction="column" justifyContent="space-around" alignItems="center" >
             <Grid item>
             <img
              src={pic2}
              className="logo"
              alt="logo"
            />
             </Grid>
             
             <Grid item>
             <p className ="logo-tx2">Why Choose Us?</p>
             </Grid>

        </Grid>


        
    <Grid container direction="row"   alignItems="center"  > 
    <Grid item xs={1}></Grid>
    {/* <tr>
    <td> */}
        {/* <Grid container class="item" direction="column" justifyContent="space-around" alignItems="center"  >  */}
        <Grid item container direction='column' alignItems='center' justifyContent='center' xs={2}>
        <img
              src={pic1}
              className="logo2"
              alt="logo"
            />
        <p className ="logo-tx3">Full Service</p>
        <p  className="logo-tx">We organize the whole trip agenda from your drinks, meals, busesm prioritizing your comfort.</p>
        </Grid>
        <Grid item xs={2}></Grid>
       
        <Grid item container direction='column' alignItems='center' justifyContent='center' xs={2}>
        <img
              src={pic3}
              className="logo2"
              alt="logo"
            />
        <p className ="logo-tx3">Our Story</p>
        <p  className="logo-tx">We are a company that connects you with hiking groups to find the most suitable Masar for you.</p>
        </Grid>
       
        <Grid item xs={2}></Grid>
        <Grid item container direction='column' alignItems='center' justifyContent='center' xs={2}>
        <img
              src={pic4}
              className="logo2"
              alt="logo"
            />
        <p className ="logo-tx3">Our Goal</p>
        <p  className="logo-tx">Our goal is to let you explore and know more about Palestine through our Masarat.</p>
        </Grid>
        <Grid item xs={1}></Grid>
         
    </Grid>
</Grid>
    </Grid>
  );
};

export default About;