import { createRouter, createWebHistory } from "vue-router";
import PainelView from "./views/PainelView.vue";
import MenuView from "./views/MenuView.vue";
import ConfigurationView from "./views/ConfigurationView.vue";
import RegisterView from "./views/RegisterView.vue";
import LoginView from "./views/LoginView.vue";
import ProfileView from "./views/ProfileView.vue";

const routes = [
  {
    path: "/",
    redirect: "/painel",
  },
  {
    path: "/painel",
    name: "painel",
    component: PainelView,
  },
  {
    path: "/menu",
    name: "menu",
    component: MenuView,
  },
  {
    path: "/configuracoes",
    name: "configuracoes",
    component: ConfigurationView,
  },
  {
    path: "/register",
    name: "register",
    component: RegisterView,
  },
  {
    path: "/login",
    name: "login",
    component: LoginView,
  },
  {
    path: "/profile",
    name: "profile",
    component: ProfileView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
