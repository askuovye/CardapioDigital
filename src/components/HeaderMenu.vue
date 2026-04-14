<script setup>
const props = defineProps({
  currentPage: String,
});

const emit = defineEmits(["page-change"]);

function navigateTo(page) {
  emit("page-change", page);
}
</script>

<template>
  <nav>
    <h1>Cardápio Digital</h1>
    <div>
      <button
        :class="['button-nav', { active: currentPage === 'painel' }]"
        @click="navigateTo('painel')"
      >
        Painel
      </button>
      <button
        :class="['button-nav', { active: currentPage === 'menu' }]"
        @click="navigateTo('menu')"
      >
        Menu
      </button>
      <button
        :class="['button-nav', { active: currentPage === 'configuracoes' }]"
        @click="navigateTo('configuracoes')"
      >
        Configurações
      </button>
    </div>
    <div>
      <button>
        <i class="bi bi-cart-fill"></i>
      </button>
      <button :class="['button-nav', { active: currentPage === 'register' }]" @click="navigateTo('register')">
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
