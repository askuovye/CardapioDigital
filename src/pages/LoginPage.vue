<script setup>
import HeaderMenu from "@/components/HeaderMenu.vue";
import LoginForm from "../components/LoginForm.vue";

defineProps({ currentPage: String });
const emit = defineEmits(["page-change"]);

function handlePageChange(page) {
  emit("page-change", page);
}
</script>

<template>
  <div class="page-wrapper">
    <div class="bg-image"></div>
    <div class="bg-scrim"></div>

    <header class="page-header">
      <HeaderMenu :current-page="currentPage" @page-change="handlePageChange" />
    </header>

    <div class="left-col">
      <div class="brand">
        <h1 class="brand-title">The Culinary<br />Editorial</h1>
        <p class="brand-quote">
          "Crafting experiences that linger long after the last bite."
        </p>
      </div>
    </div>

    <div class="right-col">
      <LoginForm @page-change="handlePageChange" />
      <p class="version-tag">ARTISANAL INTERFACE SYSTEM V1.0</p>
    </div>

    <footer class="page-footer">
      <span>© 2024 The Artisanal Hearth. All rights reserved.</span>
      <nav class="footer-nav">
        <a href="#">Política de Privacidade</a>
        <a href="#">Termos de Serviço</a>
        <a href="#">Suporte</a>
      </nav>
    </footer>
  </div>
</template>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header"
    "left   right"
    "footer footer";
  position: relative;
  overflow: hidden;
}

.bg-image {
  position: fixed;
  inset: 0;

  background:
    linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.1) 0%,
      rgba(29, 26, 22, 0.45) 38%,
      rgba(29, 26, 22, 1) 56%
    ),
    url("https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1400&q=80");

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  z-index: 0;
}

.bg-scrim {
  position: fixed;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(10, 10, 8, 0.35) 0%,
    rgba(10, 10, 8, 0.55) 50%,
    rgba(10, 10, 8, 0.82) 100%
  );
  z-index: 1;
}

.page-header {
  grid-area: header;
  position: relative;
  z-index: 10;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.left-col {
  grid-area: left;
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  padding: 0 56px 72px;
}

.brand-title {
  font-family: "Georgia", "Times New Roman", serif;
  font-size: clamp(44px, 5.5vw, 72px);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.05;
  margin: 0 0 20px;
  letter-spacing: -0.02em;
}

.brand-quote {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.55);
  font-style: italic;
  margin: 0;
  line-height: 1.6;
  max-width: 380px;
}

.right-col {
  grid-area: right;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 60px 56px 40px;
}

.version-tag {
  font-size: 10px;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.2);
  text-align: right;
  margin: 32px 0 0;
  text-transform: uppercase;
}

.page-footer {
  grid-area: footer;
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 56px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  background: rgba(0, 0, 0, 0.3);
}

.footer-nav {
  display: flex;
  gap: 28px;
}

.footer-nav a {
  color: rgba(255, 255, 255, 0.35);
  text-decoration: none;
  transition: color 0.2s;
}

.footer-nav a:hover {
  color: rgba(255, 255, 255, 0.7);
}
</style>