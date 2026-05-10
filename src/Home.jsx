import React, { useEffect, useState } from 'react';
import { Collapse,IconButton} from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles';
import warp from './about 1.png';
import Header from "./Header.jsx";
import PlaceToVisit from './Contact';






const useStyles = makeStyles((theme) => ({
  place: {
    paddingTop: "107px",
    paddingLeft: "359px",
    width: 200,
    height: 100
    
  },
  placeContainer: {
    minHeight: '100vh',
   backgroundColor:"#fff",
    backgroundRepeat: 'no-repeat',
    backgroundSize: "cover"
  },
  placeText: {
    position: "absolute",
    top: "20%",
    left: "10%",
    color:"black",
    fontSize: "400%",
    fontFamily: 'Noto Serif JP',
    
    
    
    
    
        
    
  },
  placeSecondaryText: {
    position: "absolute",
    top: "25%",
    left: "25%",
    color:"white",
    padding:30,
    fontSize: 60,
    fontWeight: 'bold',
    fontFamily: 'Prata' ,
    textAlign: 'center',
    inlineSize: "600px"
    

   
  },
  placeSecondaryText2: {
    position: "absolute",
    top: "60%",
    left: "6%",
    color:"black",
    padding:30,
    fontSize: 25,
    fontWeight: 'bold',
    fontFamily: 'Noto Serif JP',
    textAlign: 'center',
    inlineSize: "400px"

   
  },
  placeButton: {  
    position: "absolute",
    top: "70%",
    left: "9%",
    width: "20%",
    color:'white',
    fontFamily:  "Concert One",
    backgroundColor: "#959494",
    borderRadius: "1010px",
    fontsize: "100%",
    
  },
  placeButton2: {  
    position: "absolute",
    top: "80%",
    left: "9%",
    width: "20%",
    color:'white',
    backgroundColor: "#959494",
    borderRadius: "1010px",
    fontFamily:  "Concert One",

    
  },
  
  container1: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 2,
    max_width: 2,
    padding: 8,
    marginBottom: 1,
    marginTop: 10,
  },
  imge:{
    alignItems:'center',
    paddingLeft:550,
    paddingBottom:100,
    
  },
  logo:{
    width:50,
    height:60,
    borderRadius:'10px',
    paddingLeft:700,
    
  },
  logo1:{
    width:1650,
    height:600,
    borderRadius:'20px',
    paddingLeft:100,
    paddingBottom:100
  },
  logomain:{
    paddingBottom:100,
    direction:'column',
     justifyContent:'space-around',
    alignItems:'center'

  },
  // root: {
  //   flexGrow: 1,
  //   // paddingBottom:60
  // },
  // paper: {
    
  //   margin: 'auto',
  //   maxWidth: 800,
  // },
  // image: {
  //   width: 600,
  //   height: 500,
  // },
  // img: {
  //   // margin: 'auto',
  //   display: 'block',
  //   width:1200,
  //   height:400,
  //   borderRadius:'20px',
  // },



}))

const Home = () => {
  const classes = useStyles();
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    setChecked(true);
  }, []);
  return (
    
    <div  className={classes.placeContainer}>
            <div item>
              <Header></Header>
              
            </div>
      <Collapse
          in={checked}
          {...(checked ? { timeout: 1000 } : {})}
          collapsedHeight={50}
      >
      
      </Collapse>
        <div className={classes.container1}>
          <p className={classes.placeSecondaryText}> Your Perfect Tour In Palestine Starts Here!
        </p>
        
        </div>
        <img
                 src={warp}
                  className={classes.logo1}
                 alt="logo"
              />
        {/* <div className={classes.root}> */}
    
        {/* <Grid container spacing={2} className={classes.paper}>
          <Grid item>
            <ButtonBase className={classes.image}>
              <img className={classes.img} alt="complex" src={warp} />
            </ButtonBase>
          </Grid>
          <Grid item xs={1} sm container>
            <Grid item xs container direction="column" spacing={2}>
              <Grid  className='text'>
                <Typography gutterTop variant="subtitle1">
                  Standard license
                </Typography>
                <Typography variant="body2" gutterTop>
                  Full resolution 1920x1080 • JPEG
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  ID: 1030114
                </Typography>
              </Grid>
              {/* <Grid item>
                <Typography variant='overline' style={{ cursor: 'pointer' }}>
                  Remove
                </Typography>
              </Grid> */}
            {/* </Grid>
            
          </Grid>
        </Grid>
 
      </div>  */}

          {/* <Grid  className={classes.warp}>
            
              <img
                 src={warp}
                  className={classes.logo1}
                 alt="logo"
              />
                      <div  className="conthome">
                          <Grid className={classes.logomain} >
                          <Grid>
                                    <img
                                      src={icon1}
                                      className={classes.logo}
                                      alt="logo"
                                    /> 
                                     <h3 className='h3'>1234</h3>
                                     </Grid>
                                     <Grid>
                                    <img
                                      src={icon1}
                                      className={classes.logo}
                                      alt="logo"
                                    /> 
                                     <h3 className='h3'> 1234</h3>
                                     </Grid>
                                     <Grid>
                                    <img
                                      src={icon1}
                                      className={classes.logo}
                                      alt="logo"
                                    /> 
                                     <h3 className='h3'>1234</h3>
                                     </Grid>
                                     <Grid>
                                    <img
                                      src={icon1}
                                      className={classes.logo}
                                      alt="logo"
                                    /> 
                                     <h3 className='h3'>1234</h3>
                                     </Grid>
                                   
                          </Grid>        
                        </div>
            
          </Grid>  */}


          <PlaceToVisit />
      </div>
      
       
         
        
    
  )
}

export default Home;