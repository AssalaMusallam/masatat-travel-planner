import React from 'react';
import './imageCard.css';
import {  Grid } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import Card from '@material-ui/core/Card';
import back1 from '../pal.jpg'
import back2 from '../pal2.png'
import back3 from '../pal3.png'
import back4 from '../pal4.png'
import back5 from '../jre.jpg'
import back6 from '../dead.jpg'

import CardMedia from '@material-ui/core/CardMedia';

const useStyles = makeStyles({
  root: {
    maxWidth: 645,
    background: 'rgba(0,0,0,0.5)',
    margin: '20px',
    alignItems:'center'
  },
  media: {
    height: 400,
    width:500
  },
  title: {
    fontFamily: 'Nunito',
    fontWeight: 'bold',
    fontSize: '2rem',
    color: '#fff',
  },
  desc: {
    fontFamily: 'Nunito',
    fontSize: '1.1rem',
    color: '#ddd',
  },
  Card:{
    // backgroundColor:'#0F4177',
    minHeight: '100vh',
    display:'grid',
    
  },

});

export default function ImageCard({ place, checked }) {
  const classes = useStyles();

  return (

      <div className="cont2">
          <h1  className='place'> Latest on Instagram</h1>
          <div  className="cont">
            
              <Grid className="cont1">
  
                        <Card className={classes.root}>
                          <CardMedia
                            className={classes.media}
                            
                            image={back1}
                            title="Contemplative Reptile"
                          />
                         
                        </Card>
                        <Card className={classes.root} >
                          <CardMedia
                            className={classes.media}
                           
                            image={back2}
                            title="Contemplative Reptile"
                          />
                          
                        </Card>
                      
                      
                      
                      
                        <Card className={classes.root}>
                          <CardMedia
                            className={classes.media}
                           
                            image={back3}
                            title="Contemplative Reptile"
                          />
                          
                        </Card>
                        <Card className={classes.root}>
                          <CardMedia
                            className={classes.media}
                            
                            image={back4}
                            title="Contemplative Reptile"
                          />

                        </Card>
                                      <Card className={classes.root}>
                          <CardMedia
                            className={classes.media}
                           
                            image={back5}
                            title="Contemplative Reptile"
                          />

                        </Card>
                                      <Card className={classes.root}>
                          <CardMedia
                            className={classes.media}
                            
                            image={back6}
                            title="Contemplative Reptile"
                          />

                        </Card>
              </Grid>    
                  
          </div>
      </div>

  );
}
