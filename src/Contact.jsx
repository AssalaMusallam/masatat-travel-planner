import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import ImageCard from './components/ImageCard';

import Contact from './Contact2.jsx';

const useStyles = makeStyles((theme) => ({
  root: {
    // minHeight: '100vh',
    height:'1100px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    
    },
    backgroundColor:"#D9E7F8"
    
  },
}));
export default function () {
  const classes = useStyles();

  return (
    <div >
 
      <div className={classes.root} id="place-to-visit">
      <ImageCard />
      </div>
      
      <div>
      <Contact />
      </div>
    </div>
    
  );
}