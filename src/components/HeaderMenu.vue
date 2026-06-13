<script setup>
import { computed, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { getAuth } from "firebase/auth";
import { useAdmin } from "@/composables/useAdmin";

const router = useRouter();
const route = useRoute();
const auth = getAuth();
const { isAdmin, checkAdminStatus } = useAdmin();

const isLoggedIn = computed(() => !!auth.currentUser);

onMounted(async () => {
  await checkAdminStatus();
});

function navigateTo(page) {
  router.push({ name: page });
}

function isActive(pageName) {
  return route.name === pageName;
}

function handleProfileClick() {
  if (isLoggedIn.value) {
    navigateTo("profile");
  } else {
    navigateTo("login");
  }
}
</script>

<template>
  <nav>
    <h1>Cardápio Digital</h1>

    <div>
      <button
        v-if="isAdmin"
        :class="['button-nav', { active: isActive('painel') }]"
        @click="navigateTo('painel')"
      >
        Painel
      </button>
      <button
        :class="['button-nav', { active: isActive('menu') }]"
        @click="navigateTo('menu')"
      >
        Menu
      </button>
      <button
        :class="['button-nav', { active: isActive('configuracoes') }]"
        @click="navigateTo('configuracoes')"
      >
        Configurações
      </button>
    </div>

    <div>
      <button>
        <i class="bi bi-cart-fill"></i>
      </button>

      <button
        :class="[
          'button-nav',
          {
            active:
              isActive('profile') || isActive('login') || isActive('register'),
          },
        ]"
        @click="handleProfileClick"
        :title="isLoggedIn ? 'Ver perfil' : 'Entrar / Registrar'"
      >
        <i class="bi bi-person-circle"></i>
      </button>
    </div>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: "Arial", sans-serif;
  padding: 1.5rem;
  background-color: #0c0a09;

  h1 {
    color: #fff;
    font-size: 1.5rem;
  }

  button {
    background: none;
    border: none;
    color: #fff;
    font-size: 1rem;
    cursor: pointer;
    margin-left: 1rem;
    font-weight: bold;

    i {
      font-size: 1.5rem;
    }
  }
}

.button-nav {
  &:hover {
    text-decoration: underline;
    text-underline-offset: 6px;
  }

  &:focus {
    text-decoration: underline;
    text-underline-offset: 6px;
    color: #ef6431;
  }

  &.active {
    text-decoration: underline;
    text-underline-offset: 6px;
    color: #ef6431;
  }
}
</style>
