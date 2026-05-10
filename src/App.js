
  
import React from 'react';
import './App.css';
import { Grid } from '@material-ui/core';
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from "react-router-dom";
import { makeStyles } from '@material-ui/core/styles';

import Home from './Home.jsx'
import About from './About.jsx'
import Login from './Login.jsx'
import SignUp from './SignUp.jsx'
import Create from './Create.jsx'
import Rigester from './Rigester.jsx'
import TripD1 from './TripD1.js'
import TripD2 from './TripD2.js'
import TripD3 from './TripD3.js'




const useStyles = makeStyles((theme) => ({
  
}));
function App() {
   const classes = useStyles();
  return (
     <div className={classes.root}>
        <Router>
          <Grid container direction="column">
 
            
            
            <Switch>
              <Route exact path="/">
                <Home />
              </Route>
              <Route exact path="/About">
                <About />
              </Route>
              <Route exact path="/Login">
                <Login />
              </Route>
              <Route exact path="/SignUp">
                <SignUp />
              </Route>
              <Route exact path="/create">
                <Create />
              </Route>
              <Route exact path="/Rigester">
                <Rigester />
              </Route>
              <Route exact path="/TripD1">
                <TripD1 />
              </Route>
              <Route exact path="/TripD2">
                <TripD2 />
              </Route>
              <Route exact path="/TripD3">
                <TripD3 />
              </Route>

              
            
            </Switch>

          </Grid>
        </Router>
      </div>
  );
}

export default App;