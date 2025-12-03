<template>
  <div>
    <Beverage :isIced="beverageStore.currentTemp === 'Cold'" />

    <ul>
      <li>
        <template v-for="temp in beverageStore.temps" :key="temp">
          <label>
            <input
              type="radio"
              name="temperature"
              :id="`r${temp}`"
              :value="temp"
              v-model="beverageStore.currentTemp"
            />
            {{ temp }}
          </label>
        </template>
      </li>
    </ul>

    <ul>
      <li>
        <template v-for="b in beverageStore.bases" :key="b.id">
          <label>
            <input
              type="radio"
              name="bases"
              :id="`r${b.id}`"
              :value="b"
              v-model="beverageStore.currentBase"
            />
            {{ b.name }}
          </label>
        </template>
      </li>
    </ul>

    <ul>
      <li>
        <template v-for="s in beverageStore.syrups" :key="s.id">
          <label>
            <input
              type="radio"
              name="syrups"
              :id="`r${s.id}`"
              :value="s"
              v-model="beverageStore.currentSyrup"
            />
            {{ s.name }}
          </label>
        </template>
      </li>
    </ul>

    <ul>
      <li>
        <template v-for="c in beverageStore.creamers" :key="c.id">
          <label>
            <input
              type="radio"
              name="creamers"
              :id="`r${c.id}`"
              :value="c"
              v-model="beverageStore.currentCreamer"
            />
            {{ c.name }}
          </label>
        </template>
      </li>
    </ul>

    <div class="auth-row">
      <button v-if="!beverageStore.user" @click="withGoogle">
        Sign in with Google
      </button>
      <template v-else>
        <span class="user-label">
          {{ beverageStore.user.displayName || beverageStore.user.email }}
        </span>
        <button @click="handleSignOut">Sign out</button>
      </template>
    </div>

    <input
      v-model="beverageStore.currentName"
      type="text"
      placeholder="Beverage Name"
    />

    <button @click="handleMakeBeverage" :disabled="!beverageStore.user">
      🍺 Make Beverage
    </button>

    <p v-if="!beverageStore.user" class="hint">
      Sign in to create and save beverages
    </p>

    <p v-if="message" class="status-message">
      {{ message }}
    </p>
  </div>

  <div
    v-if="beverageStore.user && beverageStore.beverages.length > 0"
    style="margin-top: 20px"
  >
    <h3 style="color: white">Your Saved Beverages:</h3>
    <template v-for="beverage in beverageStore.beverages" :key="beverage.id">
      <input
        type="radio"
        :id="beverage.id"
        :value="beverage"
        v-model="beverageStore.currentBeverage"
        @change="beverageStore.showBeverage()"
      />
      <label :for="beverage.id">{{ beverage.name }}</label>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Beverage from './components/Beverage.vue';
import { useBeverageStore } from './stores/beverageStore';
import { auth } from './firebase';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';

const beverageStore = useBeverageStore();
beverageStore.init();

const message = ref('');

const showMessage = (txt: string) => {
  message.value = txt;
  setTimeout(() => {
    message.value = '';
  }, 5000);
};

const withGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
    showMessage('Successfully signed in!');
  } catch (error: any) {
    console.error('Error signing in with Google:', error);
    showMessage(`Sign-in error: ${error.message}`);
  }
};

const handleSignOut = async () => {
  try {
    await signOut(auth);
    showMessage('Successfully signed out!');
  } catch (error: any) {
    console.error('Error signing out:', error);
    showMessage(`Sign-out error: ${error.message}`);
  }
};

const handleMakeBeverage = () => {
  const txt = beverageStore.makeBeverage();
  showMessage(txt);
};

// auth state changes
onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    beverageStore.setUser(user);
  });
});
</script>

<style lang="scss">
body,
html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: #6e4228;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
}

ul {
  list-style: none;
}

.auth-row {
  margin-top: 10px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-label {
  color: #ffffff;
  font-size: 0.9rem;
}

.hint {
  margin-top: 4px;
  color: #ffffff;
  font-size: 0.85rem;
}

.status-message {
  margin-top: 8px;
  padding: 6px 10px;
  border-radius: 4px;
  background: #fff3cd;
  border: 1px solid #ffeeba;
  color: #856404;
  font-size: 0.9rem;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
