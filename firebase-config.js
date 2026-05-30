// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
   apiKey:"AlzaSyBnVY-3y55vWDiYDeiB4S2FWIFOjW_ZnxA",
authDomain: "zyrex-hack.firebaseapp.com", databaseURL: "https://zyrex-hack-default-rtdb.firebaseio.com",
projectid: "Anshu-hack",

storageBucket: "zyrex-hack.firebasestorage.app",
15 messagingSenderld: "472650083702",
appld: "1:472650083702:web:557e2d837c6916d4bd5e57",
17 measurementid: "G-ZH4CT7HESE
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };