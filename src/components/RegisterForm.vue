<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import {
  getAuth,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

const router = useRouter();
const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const errorMsg = ref("");
const loading = ref(false);

const register = async () => {
  errorMsg.value = "";
  if (password.value !== confirmPassword.value) {
    errorMsg.value = "As senhas não coincidem.";
    return;
  }
  loading.value = true;
  try {
    const userCredential = await createUserWithEmailAndPassword(
      getAuth(),
      email.value,
      password.value,
    );
    console.log("Usuário registrado:", userCredential.user);
    router.push({ name: "painel" });
  } catch (error) {
    errorMsg.value = friendlyError(error.code);
  } finally {
    loading.value = false;
  }
};

const signInWithGoogle = async () => {
  errorMsg.value = "";
  loading.value = true;
  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(getAuth(), provider);
    router.push({ name: "painel" });
  } catch (error) {
    errorMsg.value = friendlyError(error.code);
  } finally {
    loading.value = false;
  }
};

function friendlyError(code) {
  const map = {
    "auth/email-already-in-use": "Este email já está em uso.",
    "auth/invalid-email": "Email inválido.",
    "auth/weak-password": "A senha deve ter pelo menos 6 caracteres.",
    "auth/popup-closed-by-user": "Login cancelado.",
  };
  return map[code] || "Ocorreu um erro. Tente novamente.";
}
</script>

<template>
  <div class="form-wrapper">
    <div class="form-header">
      <h2 class="form-title">Junte-se à <span class="highlight">Mesa</span></h2>
      <p class="form-subtitle">
        Comece sua jornada através de nossa seleção artesanal cuidadosamente
        escolhida.
      </p>
    </div>

    <div class="fields">
      <div class="field-group">
        <label class="field-label">Nome</label>
        <input
          v-model="name"
          type="text"
          class="field-input"
          placeholder="Digite seu nome completo"
          autocomplete="name"
        />
      </div>

      <div class="field-group">
        <label class="field-label">Email</label>
        <input
          v-model="email"
          type="email"
          class="field-input"
          placeholder="chef@hearth.com"
          autocomplete="email"
        />
      </div>

      <div class="field-row">
        <div class="field-group">
          <label class="field-label">Senha</label>
          <input
            v-model="password"
            type="password"
            class="field-input"
            placeholder="••••••••"
            autocomplete="new-password"
          />
        </div>
        <div class="field-group">
          <label class="field-label">Confirmar Senha</label>
          <input
            v-model="confirmPassword"
            type="password"
            class="field-input"
            placeholder="••••••••"
            autocomplete="new-password"
          />
        </div>
      </div>

      <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

      <button class="btn-primary" @click="register" :disabled="loading">
        <span v-if="loading" class="spinner"></span>
        <span v-else>Criar Sua Conta</span>
      </button>

      <div class="divider">
        <span>ou</span>
      </div>

      <button class="btn-google" @click="signInWithGoogle" :disabled="loading">
        <svg width="18" height="18" viewBox="0 0 48 48" class="google-icon">
          <path
            fill="#EA4335"
            d="M24 9.5c3.5 0 6.6 1.2 9.1 3.2l6.8-6.8C35.8 2.5 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.4 13.1 17.7 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17z"
          />
          <path
            fill="#FBBC05"
            d="M10.6 28.6A14.8 14.8 0 0 1 9.5 24c0-1.6.3-3.1.7-4.6l-7.9-6.1A23.9 23.9 0 0 0 0 24c0 3.9.9 7.5 2.7 10.7l7.9-6.1z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2 1.4-4.6 2.2-7.7 2.2-6.3 0-11.6-3.6-13.4-9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"
          />
        </svg>
        Entrar com Google
      </button>
    </div>

    <p class="legal-text">
      Ao criar uma conta, você concorda com nossos padrões culinários.
    </p>
    <p class="login-link">
      Já tem uma conta?
      <a href="" @click.prevent="router.push({ name: 'login' })">Faça login</a>
    </p>
  </div>
</template>

<style scoped>
.form-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* ── Header ──────────────────────── */
.form-header {
  margin-bottom: 32px;
}

.form-title {
  font-family: "Georgia", "Times New Roman", serif;
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 700;
  color: #f0e8dc;
  margin: 0 0 12px;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.highlight {
  color: #e8671a;
}

.form-subtitle {
  font-size: 15px;
  color: rgba(240, 232, 220, 0.5);
  margin: 0;
  line-height: 1.6;
  max-width: 380px;
}

/* ── Fields ──────────────────────── */
.fields {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.field-label {
  font-size: 13px;
  font-weight: 500;
  color: rgba(240, 232, 220, 0.7);
  letter-spacing: 0.02em;
}

.field-input {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 13px 16px;
  font-size: 14px;
  color: #f0e8dc;
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s;
  width: 100%;
  box-sizing: border-box;
}

.field-input::placeholder {
  color: rgba(240, 232, 220, 0.25);
}

.field-input:focus {
  border-color: rgba(232, 103, 26, 0.6);
  background: rgba(255, 255, 255, 0.09);
}

/* ── Error ───────────────────────── */
.error-msg {
  font-size: 13px;
  color: #ff7a6b;
  margin: 0;
  padding: 10px 14px;
  background: rgba(255, 107, 107, 0.08);
  border: 1px solid rgba(255, 107, 107, 0.2);
  border-radius: 8px;
}

/* ── Buttons ─────────────────────── */
.btn-primary {
  width: 100%;
  padding: 15px;
  background: linear-gradient(90deg, #f5642f 0%, #b03803 100%);
  color: #fff;
  border: none;
  border-radius: 50px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  letter-spacing: 0.02em;
  transition:
    background 0.2s,
    transform 0.1s;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
}

.btn-primary:hover:not(:disabled) {
  background: linear-gradient(90deg, #d94e1f 0%, #8c2c02 100%);
}

.btn-primary:active:not(:disabled) {
  transform: scale(0.98);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-google {
  width: 100%;
  padding: 13px;
  background: rgba(255, 255, 255, 0.06);
  color: #f0e8dc;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition:
    background 0.2s,
    border-color 0.2s;
}

.btn-google:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.btn-google:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ── Divider ─────────────────────── */
.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgba(240, 232, 220, 0.2);
  font-size: 12px;
  letter-spacing: 0.06em;
}

.divider::before,
.divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
}

/* ── Spinner ─────────────────────── */
.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ── Bottom text ─────────────────── */
.legal-text {
  font-size: 12px;
  color: rgba(240, 232, 220, 0.25);
  text-align: center;
  margin: 16px 0 0;
  font-style: italic;
}

.login-link {
  font-size: 14px;
  color: rgba(240, 232, 220, 0.5);
  text-align: center;
  margin: 8px 0 0;
}

.login-link a {
  color: #e8671a;
  text-decoration: none;
  font-weight: 600;
  transition: opacity 0.2s;
}

.login-link a:hover {
  opacity: 0.8;
}
</style>
