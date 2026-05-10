const firebase = require("firebase/app");
// Required for side-effects
require("firebase/firestore");
const firebaseConfig = {
   var firebaseConfig = {
    apiKey: "AIzaSyDsDYy2yex5RYNVwYuz5piofnulL0E0j3w",
    authDomain: "pal-masarat.firebaseapp.com",
    projectId: "pal-masarat",
    storageBucket: "pal-masarat.appspot.com",
    messagingSenderId: "1057254020359",
    appId: "1:1057254020359:web:9308de05249ad3e3a121a2"
  
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);
var db = firebase.firestore();
export { firebase, db as default };

