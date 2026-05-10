
import { AppBar, Toolbar, Grid} from '@material-ui/core'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import {  makeStyles } from '@material-ui/core/styles';

import { Link } from "react-router-dom";
import logo from "./logo9.png"

import back2 from './back.jpg';
import './header.css'

const useStyles = makeStyles((theme) => ({
  typographyStyle1: {
    color:"white",
    paddingLeft:20,
   background: 'none',
     borderRadius: "100px",
    marginRight: "20px",
    fontFamily: 'Noto Serif JP',
      fontSize:30,
    fontWeight: 30,
      
  },
  typographyStyle2: {
    color:"white",
    paddingLeft:20,
   background: 'none',
    borderRadius: "100px",
    marginRight: 20,
       fontFamily: 'Noto Serif JP',
      fontSize:30,
    fontWeight: 300,
      
  },
  typographyStyle3: {
    
  color:"white",
   background: 'none',
     borderRadius: "100px",
    marginRight: "20px",
        fontFamily: 'Noto Serif JP',
      fontSize: 30,
    fontWeight: 300,
      
  },
  typographyStyleitem: {
    display: "flex",
    justifyContent: "center",
    margin:0,
    paddingLeft:500,
      
  },
  iconStyle: {
    flex: 1
  },
  logo: {
    height: 65,
    width: 300,
  },
  imge:{
    marginRight:"90px",
    alignItems:"flex-start",
    justifyContent:"flex-start",
    flex:1

  },
  

  
  
   header: {
     minHeight: '100vh',
     backgroundImage: `url(${back2})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize:'cover'
      
      
   },
   goDown: {
    color: 'white',
    fontSize: '4rem',
    paddingLeft:700,
    padding:-1000
  },
}));

const Header = () => {
  const classes = useStyles();
  
  return (
    <div>
      <AppBar position="static" color="inherit"  className={classes.header} elevation={0}>
        <Toolbar  >
          <Grid className={classes.imge}>
              <Link to="/">
                    <img
                        src={logo}
                        className={classes.logo}
                        alt="logo"
                      />
                  </Link>
          </Grid>

          <Grid item container  className={classes.typographyStyleitem} sm={11} xs={12} direction="row-reverse" justify="center" alignItems="center">
          
          
            <a className='typographyStyle1' elevation={0} href="http://localhost:3000/Login"> Log In</a>
            <a className='typographyStyle2' elevation={0} href="http://localhost:3000/SignUp"> Sign Up</a>
            <a className='typographyStyle3' elevation={0} href="http://localhost:3000/About"> About</a>
            
              
          
          </Grid>
          
        </Toolbar>
  
      </AppBar>

      
    </div>
    
       
      
  )
}

export default Header;