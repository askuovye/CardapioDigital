<script setup>
import HeaderMenu from "@/components/HeaderMenu.vue";
import RegisterForm from "../components/RegisterForm.vue";

defineProps({ currentPage: String });
const emit = defineEmits(["page-change"]);
</script>

<template>
  <div class="page-wrapper">
    <!-- Background layers -->
    <div class="bg-base"></div>
    <div class="bg-overlay"></div>

    <header class="page-header">
      <header-menu :current-page="currentPage" @page-change="emit('page-change', $event)" />
    </header>

    <main class="page-main">
      <!-- Left: image + tagline -->
      <div class="left-col">
        <div class="image-card">
          <img
            src="https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=600&q=80"
            alt="High quality ingredients"
            class="hero-image"
          />
          <div class="image-tagline">
            <p>Aprimore sua experiência<br />digital de jantar.</p>
          </div>
        </div>
      </div>

      <!-- Right: form -->
      <div class="right-col">
        <RegisterForm @page-change="emit('page-change', $event)" />
      </div>
    </main>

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
  display: flex;
  flex-direction: column;
  position: relative;
  background: #1a1c14;
}

.bg-base {
  position: fixed;
  inset: 0;

  background:
    linear-gradient(
    270deg,
      rgba(0, 0, 0, 0.1) 0%,
      rgba(29, 26, 22, 0.45) 38%,
      rgba(29, 26, 22, 1) 56%
    ),
    url("https://www.treehugger.com/thmb/x-UImWmoPfd5wuu764Vo1b96RJU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-503022030-87565c35c48742c784e2728baecdc4ed.jpg");
  filter: brightness(0.4) saturate(0.6);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  z-index: 0;
}

.bg-overlay {
  position: fixed;
  inset: 0;
  background:
    radial-gradient(ellipse at 70% 40%, rgba(232, 103, 26, 0.06) 0%, transparent 55%),
    radial-gradient(ellipse at 20% 80%, rgba(60, 80, 30, 0.15) 0%, transparent 50%);
  z-index: 0;
}

.page-header {
  position: relative;
  z-index: 10;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.page-main {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
  padding: 60px 40px;
  position: relative;
  z-index: 1;
}

/* ── Left column ─────────────────── */
.left-col {
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-card {
  position: relative;
  border-radius: 18px;
  overflow: visible;
  width: 100%;
  max-width: 460px;
}

.hero-image {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 18px;
  display: block;
  filter: brightness(0.88) saturate(0.85);
}

.image-tagline {
  position: absolute;
  bottom: -24px;
  left: -16px;
  background: #f5642f;
  border-radius: 18px;
  padding: 22px 28px;
  max-width: 280px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
}

.image-tagline p {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  line-height: 1.35;
  letter-spacing: -0.01em;
}

/* ── Right column ────────────────── */
.right-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-bottom: 24px;
}

/* ── Footer ──────────────────────── */
.page-footer {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
}

.footer-nav {
  display: flex;
  gap: 24px;
}

.footer-nav a {
  color: rgba(255, 255, 255, 0.3);
  text-decoration: none;
  transition: color 0.2s;
}

.footer-nav a:hover {
  color: rgba(255, 255, 255, 0.6);
}
</style>