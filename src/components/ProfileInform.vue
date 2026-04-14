<script setup>
import { computed, onMounted } from "vue";
import { getAuth, signOut } from "firebase/auth";
import { useRouter } from "vue-router";
import { useUserProfile } from "@/composables/useUserProfile";

const router = useRouter();
const auth = getAuth();
const user = auth.currentUser;
const { userProfile, fetchUserProfile } = useUserProfile();

onMounted(() => {
  fetchUserProfile();
});

const displayName = computed(
  () => userProfile.value.displayName || user?.displayName || "Usuário",
);
const email = computed(() => user?.email || "usuario@example.com");
const photoURL = computed(
  () => userProfile.value.photoURL || user?.photoURL || null,
);
const address = computed(() => userProfile.value.address || "Não informado");

const firstName = computed(() => displayName.value.split(" ")[0]);
const lastName = computed(() =>
  displayName.value.split(" ").slice(1).join(" "),
);

const memberYear = computed(() => {
  if (user?.metadata?.creationTime) {
    return new Date(user.metadata.creationTime).getFullYear();
  }
  return new Date().getFullYear();
});

const handleLogout = async () => {
  const confirmed = confirm("Tem certeza que deseja fazer logout?");
  if (confirmed) {
    try {
      await signOut(auth);
      router.push({ name: "menu" });
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  }
};
</script>

<template>
  <div class="profile-page">
    <div class="bg-texture"></div>

    <div class="hero-section">
      <!-- Left: info -->
      <div class="info-col">
        <p class="member-since">MEMBRO DESDE {{ memberYear }}</p>

        <h1 class="profile-name">
          <span class="name-first">{{ firstName }}</span
          ><br />
          <span class="name-last">{{ lastName }}</span>
        </h1>

        <div class="info-cards">
          <div class="info-card">
            <div class="info-icon">
              <i class="bi bi-envelope-at-fill"></i>
            </div>
            <div class="info-text">
              <p class="info-label">ELECTRONIC MAIL</p>
              <h5 class="info-value">{{ email }}</h5>
            </div>
          </div>

          <div class="info-card">
            <div class="info-icon">
              <i class="bi bi-geo-alt-fill"></i>
            </div>
            <div class="info-text">
              <p class="info-label">CURRENT LOCALE</p>
              <h5 class="info-value">{{ address }}</h5>
            </div>
          </div>
        </div>

        <div class="action-buttons">
          <button
            class="btn-edit"
            @click.prevent="router.push({ name: 'configuracoes' })"
          >
            Editar Perfil <i class="bi bi-pencil-fill"></i>
          </button>
          <button class="btn-logout" @click="handleLogout">
            Logout <i class="bi bi-box-arrow-right"></i>
          </button>
        </div>
      </div>

      <!-- Right: photo card -->
      <div class="photo-col">
        <div class="photo-card">
          <img
            v-if="photoURL"
            :src="photoURL"
            alt="Foto de Perfil"
            class="profile-photo"
          />
          <div v-else class="profile-photo-placeholder">
            <i class="bi bi-person-fill"></i>
          </div>
          <div class="taste-badge">
            <div class="taste-badge-icon">
              <i class="bi bi-star-fill"></i>
            </div>
            <div>
              <p class="taste-label">TASTE PROFILE</p>
              <p class="taste-value">Artisanal Sommelier</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom cards -->
    <div class="bottom-section">
      <div class="card-collection">
        <h4 class="card-collection-title">Signature Collection</h4>
        <p class="card-collection-text">
          Curando as melhores texturas do forno artesanal. Sua seleção foca em
          técnicas de fogo vivo e complexidade fermentada.
        </p>
      </div>

      <div class="card-achievement">
        <div class="achievement-content">
          <p class="achievement-label">ACTIVE ACHIEVEMENT</p>
          <h4 class="achievement-title">The Umami Architect</h4>
          <p class="achievement-desc">
            Concedido por documentar mais de 50 experimentos de fermentação no
            último trimestre.
          </p>
        </div>
        <div class="achievement-icon">
          <i class="bi bi-fork-knife"></i>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-page {
  min-height: 100vh;
  background: #0e0d0b;
  position: relative;
  overflow: hidden;
  padding: 40px 48px 64px;
  font-family: "Segoe UI", sans-serif;
}

/* Subtle background texture circle */
.bg-texture {
  position: absolute;
  inset: 0;

  background:
    linear-gradient(
      270deg,
      rgba(0, 0, 0, 0.1) 0%,
      rgba(29, 26, 22, 0.45) 38%,
      rgba(29, 26, 22, 1) 56%
    ),
    url("https://img.freepik.com/premium-photo/ingredients-recipe-wooden-background_1049143-28691.jpg");
  filter: brightness(0.4) saturate(0.6);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  z-index: 0;
}

/* ── Hero section ────────────────── */
.hero-section {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: start;
  min-height: 580px;
}

/* ── Left col ─────────────────────── */
.info-col {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding-top: 24px;
}

.member-since {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #e8671a;
  margin: 0 0 16px;
  text-transform: uppercase;
}

.profile-name {
  margin: 0 0 32px;
  line-height: 1;
  letter-spacing: -0.02em;
}

.name-first {
  font-family: "Georgia", serif;
  font-size: clamp(40px, 5vw, 66px);
  font-weight: 700;
  color: #ffffff;
  display: block;
}

.name-last {
  font-family: "Georgia", serif;
  font-size: clamp(40px, 5vw, 66px);
  font-weight: 700;
  color: #e8671a;
  font-style: italic;
  display: block;
}

/* Info cards block */
.info-cards {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 16px;
  padding: 8px 0;
  margin-bottom: 36px;
  display: flex;
  flex-direction: column;
}

.info-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 18px 24px;
}

.info-card + .info-card {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.info-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: rgba(232, 103, 26, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #e8671a;
  font-size: 18px;
  flex-shrink: 0;
}

.info-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  color: rgba(255, 255, 255, 0.35);
  text-transform: uppercase;
  margin: 0 0 4px;
}

.info-value {
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  margin: 0;
}

/* Action buttons */
.action-buttons {
  display: flex;
  gap: 14px;
  align-items: center;
}

.btn-edit {
  background: #e8671a;
  color: #fff;
  border: none;
  border-radius: 50px;
  padding: 13px 28px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition:
    background 0.2s,
    transform 0.1s;
}

.btn-edit:hover {
  background: #cf5b16;
}

.btn-edit:active {
  transform: scale(0.97);
}

.btn-logout {
  background: transparent;
  color: #ffffff;
  border: 1.5px solid rgba(255, 255, 255, 0.25);
  border-radius: 50px;
  padding: 13px 28px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition:
    border-color 0.2s,
    background 0.2s,
    color 0.2s;
}

.btn-logout:hover {
  border-color: #e8671a;
  background: rgba(232, 103, 26, 0.1);
  color: #e8671a;
}

.btn-logout:active {
  transform: scale(0.97);
}

.btn-journal {
  background: transparent;
  color: #ffffff;
  border: 1.5px solid rgba(255, 255, 255, 0.25);
  border-radius: 50px;
  padding: 13px 28px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.2s;
}

.btn-journal:hover {
  border-color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.05);
}

/* ── Right col: photo card ────────── */
.photo-col {
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  padding-top: 16px;
}

.photo-card {
  position: relative;
  width: 100%;
  max-width: 340px;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.profile-photo {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
  filter: brightness(0.85) saturate(0.9);
}

.profile-photo-placeholder {
  width: 100%;
  aspect-ratio: 3 / 4;
  background: #1e1c18;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 96px;
  color: rgba(255, 255, 255, 0.1);
}

.taste-badge {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(10, 9, 7, 0.82);
  padding: 14px 18px;
  display: flex;
  align-items: center;
  gap: 14px;
  backdrop-filter: blur(4px);
}

.taste-badge-icon {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #e8671a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #fff;
  flex-shrink: 0;
}

.taste-label {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  margin: 0 0 3px;
}

.taste-value {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  font-style: italic;
  margin: 0;
}

/* ── Bottom section ──────────────── */
.bottom-section {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 16px;
  margin-top: 20px;
}

.card-collection {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 16px;
  padding: 28px;
}

.card-collection-title {
  font-size: 18px;
  font-weight: 700;
  color: #e8671a;
  font-style: italic;
  margin: 0 0 14px;
  font-family: "Georgia", serif;
}

.card-collection-text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
  line-height: 1.7;
  margin: 0;
}

.card-achievement {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 16px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.achievement-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: rgba(255, 255, 255, 0.3);
  text-transform: uppercase;
  margin: 0 0 10px;
}

.achievement-title {
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 10px;
  font-family: "Georgia", serif;
}

.achievement-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.4);
  margin: 0;
  line-height: 1.6;
}

.achievement-icon {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: #e8671a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #fff;
  flex-shrink: 0;
}
</style>
