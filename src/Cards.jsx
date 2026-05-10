import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Card from '@material-ui/core/Card';
import CardHeader from '@material-ui/core/CardHeader';
import CardMedia from '@material-ui/core/CardMedia';
import CardContent from '@material-ui/core/CardContent';
import CardActions from '@material-ui/core/CardActions';
import Avatar from '@material-ui/core/Avatar';
import IconButton from '@material-ui/core/IconButton';
import Typography from '@material-ui/core/Typography';
import { red } from '@material-ui/core/colors';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import Button from '@material-ui/core/Button';
import { Link } from "react-router-dom";
import './sign.css'

const useStyles = makeStyles((theme) => ({
  root: {
    maxWidth: 330,
    transition: "transform 0.15s ease-in-out",
    "&:hover": { transform: "scale3d(1.05, 1.05, 1)" },
    backgroundColor:'white'
  },
  media: {
    height: 0,
    transform: 'scale(1.1)',
    paddingTop: '56.25%', 
      overflow:'hidden',
  },
  
  avatar: {
    backgroundColor: red[500],
  },
  color:{
    color:'white',

  },
  // color1:{
  //   color:'white',
  //   fontWeight: 'bold',
  //   fontSize: '20px'
  // }
}));

export default function Cards(props) {
  const classes = useStyles();
  const [expanded, setExpanded] = React.useState(false);
  console.log(props)
  
  return (
    <div>
    <Card className={classes.root}>
      <CardHeader
        // className={classes.color1}
       
        avatar={
          <Avatar aria-label="recipe" className={classes.avatar}>
             {props.name}
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        
        title= {props.title}
      />

    
      <CardMedia
        className={classes.media}
        image={props.image}
      />

      <CardContent >
        <Typography   variant="body2" color="textSecondary" component="p">
        {props.creater}
        </Typography>
        
        <Typography   variant="body2" color="textSecondary" component="p">
        {props.price}
        </Typography>
        <Typography   variant="body2" color="textSecondary" component="p">
        {props.date}
        </Typography>
      </CardContent>
      <CardActions disableSpacing style={{justifyContent:'center'}}>
        <Button  className='p2' size ="small" variant="outlined" color="inherit" href="#outlined-buttons" >
        <Link className='p1' to={props.link} >
                  Learn more
                      
                  </Link>
        </Button>
      </CardActions>
    </Card>
    
    </div>
  );
}
