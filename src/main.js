import { createApp } from "vue";
import App from "./App.vue";
import { initializeApp } from "firebase/app";
import { firebaseConfig } from "./firebase/config.js";
import "./assets/reset.css";
import "bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";

initializeApp(firebaseConfig);
createApp(App).mount("#app");
