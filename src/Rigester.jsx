import React, { useState } from 'react';
import Jaffa from './Jaffa.jpeg';
import Jerusalem from "./Jerusalem.jpg";
import DeadSea from './DeadSea.jpg';
import Haifa from './Haifa.jpg'
import Tiberius from './Tiberius.jpg'
import Desert from './Desert.jpg';
import { makeStyles } from "@material-ui/core/styles";
import { AppBar, Grid,Toolbar,Typography } from "@material-ui/core";
import SeaOfGalilee from './SeaOfGalilee.jpg';
import Shechem from './Shechem.png';
import Mosque from './Mosque.jpg';
import Palace from './Palace.jpg';
import Aca from './Aca.jpg';
import Qasr from './Qasr.png';
import AlqiamaCharch from './AlqiamaCharch.jpeg';
import Card from './Cards.jsx';
import './Rigester.css';
import Header2 from './Header2.jsx'
import Button from '@material-ui/core/Button'
import ArrowForwardIcon from '@material-ui/icons/ArrowForward';
import ArrowBackIcon from '@material-ui/icons/ArrowBack';
import { Link } from "react-router-dom";


const useStyles = makeStyles((theme) => ({

  arrow:{
    width:'20px',
    height: '20px'
  },
  Toolbar:{
    backgroundColor:'#bdd4f3',
    display:'flex'
  },
  typographyStyleitem: {
    display: "flex",
    justifyContent: "center",
    margin:0,
    fontSize:'50px',
    paddingLeft:100,
    // paddingBottom:10
      
  },
  
}));

function Register() {
  const classes = useStyles();
  const ThirdCards = [ 
    {
      name: 'R',
      title : 'Acre Wall, Palestine',
      image: Aca,
      creater : "Crafted by - Rami",
      price:"Price : 200$",
      date:"30/3/2021",
      
    },
  ]
  const nextCards = [
      {
      name: 'T',
      title : 'Sea of Galilee, Palestine',
      image: SeaOfGalilee,
      creater : "Crafted by - Taleb",
      price:"Price : 100$",
      data:'20/9/2022'
      
    },
    {
      name : "M",
      title:"The canaanite city of shechem",
      image:Shechem,
      creater:"Crafted by - Motaz",
      price:"Price : 150$",
      date:'01/4/2021'
      
    },
    {
      name : "N",
      title:"Al-Aqsa Mosque, Jerusalem",
      image:Mosque,
      creater:"Crafted by - Naser",
      price:"Price : 70$",
      date:'17/8/2022'
      
    },
    {
      name : "A",
      title:"The Chinese Palace, Hebron",
      image:Palace,
      creater:"Crafted by - Anas",
      price:"Price : 200$",
      date:'19/3/2021'
    },
    {
      name : "K",
      title:"Qasr al-Basha, Gaza",
      image:Qasr,
      creater:"Crafted by - Khaled",
      price:"Price : 100$",
      data:'22/5/2021'
    },
    {
      name : "Y",
      title:"Alqiama charch, Jerusalem",
      image:AlqiamaCharch,
      creater:"Crafted by - Yousef",
      price:"Price : 250$",
      date:'21/6/2020'
    },
    
  ]

  // setCards(nextCards)
const fCards = [
  {
    name: 'M',
    title : 'Jaffa Clock Tower, Jaffa',
    image: Jaffa,
    creater : "Crafted by - Mahmmod",
    price:"Price : 100$",
    link:"TripD1",
    date:'20/3/2022'
  },
  {
    name : "A",
    title:"The Temple Mount - the golden Dome of the Rock mosque",
    image:Jerusalem,
    creater:"Crafted by - Amr",
    price:"Price : 150$",
    link:"/TripD2",
    date:'21/3/2021'
  },
  {
    name : "O",
    title:"Bahai Gardens/Aabas, Haifa",
    image:Haifa,
    creater:"Crafted by - Obada",
    price:"Price : 70$",
    link:"/TripD3",
    date:'26/9/2022'
  },
  {
    name : "A",
    title:"Dead Sea Region, Jericho",
    image:DeadSea,
    creater:"Crafted by - Ahmad",
    price:"Price : 200$",
    date:'26/7/2022'
  },
  {
    name : "S",
    title:"Sea of Galilee, Tiberius",
    image:Tiberius,
    creater:"Crafted by - Sam",
    price:"Price : 100$",
    date:'22/4/2022'
  },
  {
    name : "Q",
    title:"Negev Desert, Palestine",
    image:Desert,
    creater:"Crafted by - Qusi",
    price:"Price : 250$",
    date:'10/10/2020'
  },
  

];

  const [cards, setCards] = useState(fCards);
  const [isFirstPage, setIsFirstPage] = useState(true);
  const [isSecondPage, setIsSecondPage]=useState(false);
  
    return (
      <div >
          <Header2> </Header2>

      
      <div className="Rigester">
       
        {!isFirstPage && <Button item container xs={5} sm={2} direction="right" onClick={() => { 
          setIsFirstPage(true);
            setCards(fCards)}}>
             <ArrowBackIcon></ArrowBackIcon>
             
             
          </Button>}
        
  
        <header className="Rigester-header">
          {cards.map(card => <Card
          name = {card.name}
          title={card.title}
          image={card.image}
          creater={card.creater}
          price={card.price}
          link={card.link}
          date={card.date}
        />)}
        </header>
          {!isSecondPage && <Button item container   xs={5} sm={2} direction="row-reverse" onClick={() => { 
            setIsFirstPage(false);
            setIsSecondPage(true);
            setCards(nextCards)}}>
            <ArrowForwardIcon></ArrowForwardIcon>
          </Button>}
          
        
          {isSecondPage && <Button item container xs={5} sm={2} direction="row-reverse" onClick={() => { 
          setIsFirstPage(false);
          setIsSecondPage(false);
            setCards(ThirdCards)}}>
             <ArrowForwardIcon></ArrowForwardIcon>
             
             
          </Button>}
          


          </div>
      </div>
    );
  }
  
  export default Register;