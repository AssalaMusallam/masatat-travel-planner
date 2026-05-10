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
import quds1 from './quds1.jpg';
import quds2 from './quds2.jpg';
import quds3 from './quds3.jpg';
import quds4 from './quds4.jpg';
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
    img: quds1,

  },
  {
    img: quds2,

  },
  
  {
    img: quds3,

  },
  {
    img: quds4,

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
        Arabic QUBBAT AS-SAKHRAH, also erroneously referred to as the MOSQUE OF OMAR, this shrine in Jerusalem is the oldest extant Islamic monument. The rock over which the shrine was built is sacred to both Muslims and Jews. The Prophet Muhammad, founder of Islam, is traditionally believed to have ascended into heaven from the site. In Jewish tradition, it is here that Abraham, the progenitor and first patriarch of the Hebrew people, is said to have prepared to sacrifice his son Isaac. The Dome and Al-Aqsa Mosque are both located on the Temple Mount, the site of Solomon's Temple and its successors.     
        </p>
        <p className="text3">
        INSTRUCTIONS
        </p>
     

        <p className="text4">
        
        - Our route will start from Ramallah to Jerusalem old city and to The golden Dome of the rock mosque .
        <br></br> - The assembly point will be from the city of Ramallah, specifically, the municipality of Ramallah at 8 a.m.
        <br></br> - The bus will start at 8:30.
        <br></br> - Departure from Jerusalem at 5 pm.
        <br></br> - We will end our trip at 8 pm in the city of Ramallah, in the municipality of Ramallah.
        </p>
        <p className="text10">
       The golden Dome of the rock mosque <br></br> Crafted by - Amr <br></br> Price : $150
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