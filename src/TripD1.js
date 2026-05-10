import Popup from './Popup.js'
import './TripD.css';
import { makeStyles } from '@material-ui/core/styles';
import ImageList from '@material-ui/core/ImageList';
import ImageListItem from '@material-ui/core/ImageListItem';
import ImageListItemBar from '@material-ui/core/ImageListItemBar';
import ListSubheader from '@material-ui/core/ListSubheader';
import IconButton from '@material-ui/core/IconButton';
import InfoIcon from '@material-ui/icons/Info';
import React, { useState } from "react";
import Button from '@material-ui/core/Button';
import jaffa1 from './jaffa1.jpg';
import jaffa2 from './jaffa2.jpg';
import jaffa4 from './jaffa4.jpg';
import jaffa5 from './jaffa5.jpg';
import true1 from './true.png';
import { Link } from "react-router-dom";
import Headertripd from './Headertripd.jsx'






const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    overflow: 'hidden',
    backgroundColor: theme.palette.background.paper,
  },
  imageList: {
    width: 500,
    height: 450,
  },
  icon: {
    color: 'rgba(255, 255, 255, 0.54)',
  },
}));



const itemData = [
 

  {
    img: jaffa1,

  },
  {
    img: jaffa2,

  },
  
  {
    img: jaffa4,

  },
  {
    img: jaffa5,

  },

  
]


function App() {
  const classes = useStyles();
  const [isOpen, setIsOpen] = useState(false);
 
  const togglePopup = () => {
    setIsOpen(!isOpen);
  }
  return (
    <div className="App">
      <header className="App-header">
        <Headertripd></Headertripd>
      <div className="img">
      <ImageList rowHeight={180} className={classes.imageList}>
        <ImageListItem key="Subheader" cols={2} style={{ height: 'auto' }}>
        </ImageListItem>
        {itemData.map((item) => (
          <ImageListItem key={item.img}>
            <img src={item.img} alt={item.title} />

          </ImageListItem>
        ))}
      </ImageList>
    </div>
        <p className="text1">
        ITINERARY
        </p>

        <p className="text2">
        One of the most fascinating tourist attractions in Tel Aviv, this clock tower anchors a busy square that practically any visitor to Jaffa will walk through. Since 1903, it marks the central point of Jaffa, surrounded by historical buildings, a beautiful beach, the flea market and many cool shops, galleries, restaurants and more â€“ a great area to explore.,While not itself a most impressive monument, the clock tower is very prominent, having kickstarted the construction of more than a hundred similar structures throughout the Ottoman Empire. It has a total of four clocks, two of which show time in Israel and the other two in Europe. In the year 2001, as part of the renovation plan of the entire square, the tower was also renovated, and a small Russian-style turret now adorns its top.
        </p>
        <p className="text3">
        INSTRUCTIONS
        </p>
     

        <p className="text4">
        
        - Our route will start from Ramallah to Jaffa Clock Tower then towards the sea.
        <br></br> - The assembly point will be from the city of Ramallah, specifically, the municipality of Ramallah at 8 a.m.
        <br></br> - The bus will start at 8:30.
        <br></br> - Departure from Jaffa at 5 pm.
        <br></br> - We will end our trip at 8 pm in the city of Ramallah, in the municipality of Ramallah.
        </p>
        <p className="text5">
       Jaffa Clock Tower,Jaffa<br></br> Crafted by - Mahmood <br></br> Price : $100
        </p> 
        
        <Button  color="primary" onClick={togglePopup} variant="outlined" className="Button">
        Register
          </Button>
       

        
        {isOpen && <Popup
      content={<>
        <img src={true1} className="true" alt="true" />
        <p className='p'>Congratulations! You have registered for this hike successfully.</p>
        <Link to="/">
          <button className='button'>Done</button>
        </Link>
      </>}
      handleClose={togglePopup}
    />}

  



      </header>
    </div>
  );
}

export default App;