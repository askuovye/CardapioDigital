import { ref, computed, watch } from "vue";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

// Global state to track if auth listener is already set up
let authListenerSetup = false;
let globalUser = ref(null);
let globalAuthReady = ref(false);

export function useUserProfile() {
  const auth = getAuth();
  const firestore = getFirestore();
  const user = globalUser;
  const authReady = globalAuthReady;

  const userProfile = ref({
    displayName: "",
    photoURL: "",
    address: "",
  });
  const loading = ref(false);
  const error = ref(null);

  const userId = computed(() => user.value?.uid);

  // Set up auth listener immediately (only once globally)
  if (!authListenerSetup) {
    authListenerSetup = true;
    onAuthStateChanged(auth, (currentUser) => {
      user.value = currentUser;
      authReady.value = true;
      console.log("Auth state changed:", currentUser?.uid || "No user");
    });
  }

  async function fetchUserProfile() {
    // Wait up to 5 seconds for auth to be ready
    let attempts = 0;
    while (!authReady.value && attempts < 50) {
      await new Promise((resolve) => setTimeout(resolve, 100));
      attempts++;
    }

    if (!authReady.value) {
      console.warn("Auth took too long to initialize");
      return;
    }

    // If no user, just use empty profile (don't error)
    if (!userId.value) {
      console.log("No authenticated user, using demo profile");
      userProfile.value = {
        displayName: "Demo User",
        photoURL: "",
        address: "Not set",
      };
      return;
    }

    loading.value = true;
    error.value = null;

    try {
      const userDocRef = doc(firestore, "users", userId.value);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        const data = userDocSnap.data();
        userProfile.value = {
          displayName: data.displayName || user.value?.displayName || "",
          photoURL: data.photoURL || user.value?.photoURL || "",
          address: data.address || "",
        };
      } else {
        // Create a new profile document with Firebase Auth data
        userProfile.value = {
          displayName: user.value?.displayName || "",
          photoURL: user.value?.photoURL || "",
          address: "",
        };
        await setDoc(userDocRef, {
          displayName: userProfile.value.displayName,
          photoURL: userProfile.value.photoURL,
          address: userProfile.value.address,
          email: user.value?.email,
          createdAt: new Date(),
        });
      }
    } catch (err) {
      // If permission denied, use demo data instead of erroring
      if (err.message.includes("permission")) {
        console.warn(
          "Firestore permission denied. Make sure rules are deployed.",
          err,
        );
        userProfile.value = {
          displayName: user.value?.displayName || "Demo User",
          photoURL: user.value?.photoURL || "",
          address: "Rules not deployed - see console",
        };
      } else {
        error.value = err.message;
        console.error("Error fetching user profile:", err);
      }
    } finally {
      loading.value = false;
    }
  }

  async function updateUserProfile(profileData) {
    // Wait for auth to be ready
    if (!authReady.value) {
      console.warn("Waiting for auth to be ready...");
      await new Promise((resolve) => {
        const stopWatch = watch(authReady, () => {
          if (authReady.value) {
            stopWatch();
            resolve(true);
          }
        });
        // Timeout after 5 seconds
        setTimeout(() => stopWatch(), 5000);
      });
    }

    if (!userId.value) {
      console.warn("Cannot update: user not authenticated");
      userProfile.value = profileData;
      return false;
    }

    loading.value = true;
    error.value = null;

    try {
      const userDocRef = doc(firestore, "users", userId.value);
      await updateDoc(userDocRef, {
        displayName: profileData.displayName,
        photoURL: profileData.photoURL,
        address: profileData.address,
        updatedAt: new Date(),
      });

      userProfile.value = {
        displayName: profileData.displayName,
        photoURL: profileData.photoURL,
        address: profileData.address,
      };

      return true;
    } catch (err) {
      // If permission denied, still update locally
      if (err.message.includes("permission")) {
        console.warn("Cannot save to Firestore. Updating locally only.", err);
        userProfile.value = profileData;
        return false;
      } else {
        error.value = err.message;
        console.error("Error updating user profile:", err);
        return false;
      }
    } finally {
      loading.value = false;
    }
  }

  return {
    userProfile,
    userId,
    loading,
    error,
    fetchUserProfile,
    updateUserProfile,
  };
}
