


import React, { Component } from "react";
// import ImageUploading, { ImageListType } from "react-images-uploading";
import {  makeStyles } from '@material-ui/core/styles';

import "./Create1.css";
import Headercreate from './Headercreate.jsx'
import img from './img.jpg'
import App from './Imageupload.jsx'
import { Link } from "react-router-dom";




const emailRegex = RegExp(
  /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
);
// const [images, setImages] = React.useState([]);
// const maxNumber = 69;

// const onChange = (
//   imageList,
//   addUpdateIndex
// ) => {
//   // data for submit
//   console.log(imageList, addUpdateIndex);
//   setImages(imageList );
// };

const formValid = ({ formErrors, ...rest }) => {
  let valid = true;

  // validate form errors being empty
  Object.values(formErrors).forEach(val => {
    val.length > 0 && (valid = false);
  });

  // validate the form was filled out
  Object.values(rest).forEach(val => {
    val === null && (valid = false);
  });

  return valid;
};



export class Create1 extends Component {
  
  
  constructor(props) {
    super(props);

    this.state = {
      fullName: null,
      number: null,
      email: null,
      fromWhere: null,
      toWhere: null,
      moreInformation: null,
      date: null,
      price: null,
      uploud: null,
      formErrors: {
        fullName: "",
        number: "",
        email: "",
        fromWhere: "",
        toWhere: "",
        moreInformation: "",
        date: "",
        price: "",
        uploud: "",
      }
    };
  }

  handleSubmit = e => {
    e.preventDefault();

    if (formValid(this.state)) {
      console.log(`
        --SUBMITTING--
        Full Name: ${this.state.fullName}
        Number: ${this.state.number}
        Email: ${this.state.email}
        From Where: ${this.state.fromWhere}
        To Where: ${this.state.toWhere}
        More Information: ${this.state.moreInformation}
        Date: ${this.state.date}
        Price: ${this.state.price}
        uploud: ${this.state.uploud}
      `);
    } else {
      console.error("FORM INVALID - DISPLAY ERROR MESSAGE");
    }
  };

  handleChange = e => {
    e.preventDefault();
    const { name, value } = e.target;
    let formErrors = { ...this.state.formErrors };

    switch (name) {
      case "fullName":
        formErrors.fullName =
          value.length < 3 ? "minimum 3 characaters required" : "";
        break;
      case "number":
        formErrors.number =
          value.length < 3 ? "minimum 3 characaters required" : "";
        break;
      case "email":
        formErrors.email = emailRegex.test(value)
          ? ""
          : "invalid email address";
        break;
      case "fromWhere":
        formErrors.fromWhere =
          value.length < 6 ? "minimum 6 characaters required" : "";
        break;
        
      case "toWhere":
        formErrors.toWhere =
          value.length < 6 ? "minimum 6 characaters required" : "";
        break;
      case "moreInformation":
        formErrors.moreInformation =
          value.length < 3 ? "minimum 3 characaters required" : "";
        break;
      case "date":
        formErrors.date =
          value.length < 6 ? "minimum 6 characaters required" : "";
        break;
      case "price":
        formErrors.price =
          value.length < 3 ? "minimum 3 characaters required" : "";
        break;
        case "uploud":
        formErrors.uploud =
          value.length < 3 ? "minimum 3 characaters required" : "";
        break;
      default:
        break;
    }

    this.setState({ formErrors, [name]: value }, () => console.log(this.state));
  };
  // state={
    
  // }
  // imageHandler = (e) => {
  //   const reader = new FileReader();
  //   reader.onload = () =>{
  //     if(reader.readyState === 2){
  //       this.setState({profileImg: reader.result})
  //     }
  //   }
  //   reader.readAsDataURL(e.target.files[0])
  // };

  render() {
    const { profileImg} = this.state;
    const { formErrors } = this.state;
  
    return (
      

      <div >
           <div item position="static" color="inherit"  elevation={0}> 
                        <Headercreate> </Headercreate>
                        
                        </div>
            <div className="wrapper">

                <div className="form-wrapper">
                <h1 className='h1'>Create Trip</h1>
                <form onSubmit={this.handleSubmit} noValidate>
                    <div className="fullName">
                    <label  className="date"  htmlFor="fullName">Full Name</label>
                    <input
                        className={formErrors.fullName.length > 0 ? "error" : null}
                        placeholder="Full Name"
                        type="text"
                        name="fullName"
                        noValidate
                        onChange={this.handleChange}
                    />
                    {formErrors.fullName.length > 0 && (
                        <span className="errorMessage">{formErrors.fullName}</span>
                    )}
                    </div>
                    <div className="number">
                    <label   className="date" htmlFor="number">Number</label>
                    <input
                        className={formErrors.number.length > 0 ? "error" : null}
                        placeholder="Number"
                        type="text"
                        name="number"
                        noValidate
                        onChange={this.handleChange}
                    />
                    {formErrors.number.length > 0 && (
                        <span className="errorMessage">{formErrors.number}</span>
                    )}
                    </div>
                    <div className="email">
                    <label  className="date" htmlFor="email">Email</label>
                    <input
                        className={formErrors.email.length > 0 ? "error" : null}
                        placeholder="Email"
                        type="email"
                        name="email"
                        noValidate
                        onChange={this.handleChange}
                    />
                    {formErrors.email.length > 0 && (
                        <span className="errorMessage">{formErrors.email}</span>
                    )}
                    </div>
                    
                    <div className="fromWhere">
                    <label   className="date" htmlFor="fromWhere">From Where</label>
                    <input
                        className={formErrors.fromWhere.length > 0 ? "error" : null}
                        placeholder="From Where"
                        type="fromWhere"
                        name="fromWhere"
                        noValidate
                        onChange={this.handleChange}
                    />
                    {formErrors.fromWhere.length > 0 && (
                        <span className="errorMessage">{formErrors.fromWhere}</span>
                    )}
                    </div>
                    <div className="toWhere">
                    <label   className="date" htmlFor="toWhere">To Where</label>
                    <input
                        className={formErrors.toWhere.length > 0 ? "error" : null}
                        placeholder="To Where"
                        type="toWhere"
                        name="toWhere"
                        noValidate
                        onChange={this.handleChange}
                    />
                    {formErrors.toWhere.length > 0 && (
                        <span className="errorMessage">{formErrors.toWhere}</span>
                    )}
                    </div>
                    <div className="moreInformation">
                    <label  className="date" htmlFor="moreInformation">More Information</label>
                    <input
                        className={formErrors.moreInformation.length > 0 ? "error" : null}
                        placeholder="More Information"
                        type="text"
                        name="moreInformation"
                        noValidate
                        onChange={this.handleChange}
                    />
                    {formErrors.moreInformation.length > 0 && (
                        <span className="errorMessage">{formErrors.moreInformation}</span>
                    )}
                    </div>
                    <div className="date">
                    <label   className="date" htmlFor="date">Date</label>
                    <input
                        className={formErrors.date.length > 0 ? "error" : null}
                        placeholder="Date"
                        type="date"
                        name="date"
                        noValidate
                        onChange={this.handleChange}
                    />
                    {formErrors.date.length > 0 && (
                        <span className="errorMessage">{formErrors.datr}</span>
                    )}
                    </div>
                    <App></App>
                    <div className="submit">
                    <Link to="/Rigester">
                    <button  type="submit">submit</button>
                  </Link>
              
              <small>contact us to get know more</small>
            </div>
            
     
                    
                    
                </form>

                
                </div>
                
            </div>
      </div>
      
      
    );
    
  }
}

export default Create1;