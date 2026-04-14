import { createRouter, createWebHistory } from "vue-router";
import { getAuth } from "firebase/auth";
import PainelView from "./views/PainelView.vue";
import MenuView from "./views/MenuView.vue";
import ConfigurationView from "./views/ConfigurationView.vue";
import RegisterView from "./views/RegisterView.vue";
import LoginView from "./views/LoginView.vue";
import ProfileView from "./views/ProfileView.vue";
import { useAdmin } from "./composables/useAdmin.js";

const ADMIN_UID = "L9r7NfW33XYFEkMCUtL3MEqrfrp2";

const routes = [
  {
    path: "/",
    redirect: "/menu",
  },
  {
    path: "/painel",
    name: "painel",
    component: PainelView,
    meta: { requiresAdmin: true },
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

// Route guard to check admin access
router.beforeEach(async (to, from, next) => {
  if (to.meta.requiresAdmin) {
    const auth = getAuth();
    const user = auth.currentUser;

    // Check if user is admin
    if (user && user.uid === ADMIN_UID) {
      next();
    } else {
      console.warn("Access denied: Only admins can access this page");
      // Redirect to menu for non-admin users
      next({ name: "menu" });
    }
  } else {
    next();
  }
});

export default router;
