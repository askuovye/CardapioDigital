import { ref, computed, watch } from "vue";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc, updateDoc } from "firebase/firestore";

// Global state
let adminCheckSetup = false;
let globalIsAdmin = ref(false);
let globalAdminChecking = ref(false);

const ADMIN_UID = "L9r7NfW33XYFEkMCUtL3MEqrfrp2";

export function useAdmin() {
  const auth = getAuth();
  const firestore = getFirestore();
  const user = auth.currentUser;

  const isAdmin = globalIsAdmin;
  const isChecking = globalAdminChecking;

  async function checkAdminStatus() {
    isChecking.value = true;

    if (!user) {
      globalIsAdmin.value = false;
      isChecking.value = false;
      return false;
    }

    try {
      // Check if current user is the admin
      if (user.uid === ADMIN_UID) {
        globalIsAdmin.value = true;

        // Make sure the admin record exists in Firestore
        const userDocRef = doc(firestore, "users", user.uid);
        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
          // Update admin flag if needed
          if (!userDocSnap.data().isAdmin) {
            await updateDoc(userDocRef, { isAdmin: true });
          }
        }

        console.log("✓ Admin user detected");
        return true;
      } else {
        globalIsAdmin.value = false;
        return false;
      }
    } catch (err) {
      console.error("Error checking admin status:", err);
      globalIsAdmin.value = false;
      return false;
    } finally {
      isChecking.value = false;
    }
  }

  return {
    isAdmin,
    isChecking,
    checkAdminStatus,
    ADMIN_UID,
  };
}
