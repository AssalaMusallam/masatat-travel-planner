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
import haifa1 from './haifa1.jpg';
import haifa2 from './haifa2.jpg';
import haifa3 from './haifa3.jpg';
import haifa4 from './haifa4.jpg';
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

/**
 * The example data is structured as follows:
 *
 * import image from 'path/to/image.jpg';
 * [etc...]
 *
 * const itemData = [
 *   {
 *     img: image,
 *     title: 'Image',
 *     author: 'author',
 *   },
 *   {
 *     [etc...]
 *   },
 * ];
 */

const itemData = [
 

  {
    img: haifa1,
  },


  {
    img: haifa2,
  },
  

  {
    img: haifa3,
  },


  {
    img: haifa4,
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
        The Bahai faith is a relatively new one. It was founded 200 years ago by a Persian of the name Siyyid Ali Muhammad Shirazi. He revealed himself as the prophet Bab (meaning “gate” in Arabic) who sought out to spread his beliefs. Bab was shunned by the Shia clergy despite the fact that he gained tens of thousands of followers. He was eventually executed, only six years after he began his movement. His efforts were continued by Mirza Husayn Ali Nuri who chose the name Baha’u’llah. Also hounded by the clergy and was expelled to the Ottoman Empire.     
        
        </p>
        <p className="text3">
        INSTRUCTIONS
        </p>
     

        <p className="text4">
        
        - Our route will start from Ramallah to Bahai Gardens then towards the sea.
        <br></br> - The assembly point will be from the city of Ramallah, specifically, the municipality of Ramallah at 8 a.m.
        <br></br> - The bus will start at 8:30.
        <br></br> - Departure from Haifa at 5 pm.
        <br></br> - We will end our trip at 8 pm in the city of Ramallah, in the municipality of Ramallah.
        </p>
        <p className="text5">
        Bahai Gardens/Aabas,Haifa <br></br> Crafted by - Obada <br></br> Price : $70
        </p> 

       <Button onClick={togglePopup} variant="outlined" className="Button">Register</Button>
        {isOpen && <Popup
      content={<>
        <img src={true1} className="true" alt="true" />
        <p className='p'>Congratulations! You have registered for this hike successfully.</p>
        <Link to="/">
          <button>Done</button>
        </Link>
      </>}
      handleClose={togglePopup}
    />}

  



      </header>
    </div>
  );
}

export default App;
