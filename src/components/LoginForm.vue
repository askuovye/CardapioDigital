<script setup>
import { ref } from "vue";
import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
} from "firebase/auth";

const email = ref("");
const password = ref("");
const errorMsg = ref("");
const successMsg = ref("");
const loading = ref(false);

const emit = defineEmits(["page-change"]);

async function login() {
  errorMsg.value = "";
  loading.value = true;
  try {
    await signInWithEmailAndPassword(getAuth(), email.value, password.value);
    emit("page-change", "painel");
  } catch (error) {
    errorMsg.value = friendlyError(error.code);
  } finally {
    loading.value = false;
  }
}

async function signInWithGoogle() {
  errorMsg.value = "";
  loading.value = true;
  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(getAuth(), provider);
    emit("page-change", "painel");
  } catch (error) {
    errorMsg.value = friendlyError(error.code);
  } finally {
    loading.value = false;
  }
}

async function forgotPassword() {
  if (!email.value) {
    errorMsg.value = "Digite seu email acima para redefinir a senha.";
    return;
  }
  try {
    await sendPasswordResetEmail(getAuth(), email.value);
    successMsg.value = "Email de redefinição enviado!";
    errorMsg.value = "";
  } catch (error) {
    errorMsg.value = friendlyError(error.code);
  }
}

function friendlyError(code) {
  const map = {
    "auth/invalid-email": "Email inválido.",
    "auth/user-not-found": "Usuário não encontrado.",
    "auth/wrong-password": "Senha incorreta.",
    "auth/too-many-requests": "Muitas tentativas. Tente mais tarde.",
    "auth/popup-closed-by-user": "Login cancelado.",
    "auth/invalid-credential": "Email ou senha incorretos.",
  };
  return map[code] || "Ocorreu um erro. Tente novamente.";
}
</script>

<template>
  <div class="form-wrapper">
    <div class="form-header">
      <span class="established-badge">ESTABLISHED 2024</span>
      <h2 class="form-title">Welcome Back</h2>
      <p class="form-subtitle">
        Enter your credentials to return to the hearth and manage your artisanal
        menu.
      </p>
    </div>

    <div class="fields">
      <div class="field-group">
        <label class="field-label">Email Address</label>
        <input
          v-model="email"
          type="email"
          class="field-input"
          placeholder="chef@culinaryeditorial.com"
          autocomplete="email"
          @keyup.enter="login"
        />
      </div>

      <div class="field-group">
        <div class="label-row">
          <label class="field-label">Password</label>
          <button class="forgot-btn" type="button" @click="forgotPassword">
            Forgot Password?
          </button>
        </div>
        <input
          v-model="password"
          type="password"
          class="field-input"
          placeholder="••••••••"
          autocomplete="current-password"
          @keyup.enter="login"
        />
      </div>

      <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
      <p v-if="successMsg" class="success-msg">{{ successMsg }}</p>

      <button class="btn-primary" @click="login" :disabled="loading">
        <span v-if="loading" class="spinner"></span>
        <span v-else>Enter the Hearth</span>
      </button>

      <div class="divider"><span>or</span></div>

      <button class="btn-google" @click="signInWithGoogle" :disabled="loading">
        <svg width="18" height="18" viewBox="0 0 48 48">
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
        Sign in with Google
      </button>
    </div>

    <p class="register-link">
      New to the editorial family?
      <a href="#" @click.prevent="emit('page-change', 'register')">
        Join the hearth (Register)
      </a>
    </p>
  </div>
</template>

<style scoped>
.form-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
  max-width: 420px;
}

/* ── Header ──────────────────────── */
.form-header {
  margin-bottom: 36px;
}

.established-badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: #e8671a;
  background: rgba(232, 103, 26, 0.12);
  border: 1px solid rgba(232, 103, 26, 0.3);
  border-radius: 40px;
  padding: 4px 14px;
  margin-bottom: 18px;
}

.form-title {
  font-family: "Georgia", "Times New Roman", serif;
  font-size: clamp(30px, 3.5vw, 44px);
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 14px;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.form-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.45);
  margin: 0;
  line-height: 1.65;
}

/* ── Fields ──────────────────────── */
.fields {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.field-label {
  font-size: 11px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.55);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.forgot-btn {
  background: none;
  border: none;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  padding: 0;
  transition: color 0.2s;
}

.forgot-btn:hover {
  color: #e8671a;
}

.field-input {
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  padding: 14px 16px;
  font-size: 14px;
  color: #ffffff;
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s;
  width: 100%;
  box-sizing: border-box;
}

.field-input::placeholder {
  color: rgba(255, 255, 255, 0.2);
}

.field-input:focus {
  border-color: rgba(232, 103, 26, 0.6);
  background: rgba(255, 255, 255, 0.1);
}

/* ── Feedback ────────────────────── */
.error-msg {
  font-size: 13px;
  color: #ff7a6b;
  margin: 0;
  padding: 10px 14px;
  background: rgba(255, 107, 107, 0.08);
  border: 1px solid rgba(255, 107, 107, 0.2);
  border-radius: 8px;
}

.success-msg {
  font-size: 13px;
  color: #6bffb8;
  margin: 0;
  padding: 10px 14px;
  background: rgba(107, 255, 184, 0.08);
  border: 1px solid rgba(107, 255, 184, 0.2);
  border-radius: 8px;
}

/* ── Buttons ─────────────────────── */
.btn-primary {
  width: 100%;
  padding: 16px;
  background: #e8671a;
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
  min-height: 54px;
  margin-top: 6px;
}

.btn-primary:hover:not(:disabled) {
  background: #d45c14;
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
  color: rgba(255, 255, 255, 0.8);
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
  border-color: rgba(255, 255, 255, 0.22);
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
  color: rgba(255, 255, 255, 0.2);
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

/* ── Bottom link ─────────────────── */
.register-link {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.35);
  text-align: center;
  margin: 28px 0 0;
  line-height: 1.6;
}

.register-link a {
  color: #e8671a;
  text-decoration: none;
  font-weight: 600;
  transition: opacity 0.2s;
}

.register-link a:hover {
  opacity: 0.8;
}
</style>
