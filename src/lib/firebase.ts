import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBHZQHJXI3-QPrbNoroR2Akg6zqEwpYRt0",
  authDomain: "ecomerce-5e560.firebaseapp.com",
  projectId: "ecomerce-5e560",
  storageBucket: "ecomerce-5e560.firebasestorage.app",
  messagingSenderId: "149415086870",
  appId: "1:149415086870:web:708989991dde091f859e37",
  measurementId: "G-EGEW02DF5K"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);