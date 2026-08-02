/* ============================================================
   firebase-storage.js
   يوفر نفس واجهة window.storage (get/set/delete/list) المستخدمة
   في app.js، لكن مبنية فعلياً على Firebase Firestore بدل ميزة
   Artifacts الخاصة ببيئة Claude — بهذا تُحفظ البيانات فعلياً
   وتظهر لكل من يفتح الموقع (المعلمة والطالبات).
   لا حاجة لتعديل أي شيء في app.js.
   ============================================================ */
(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyClFJKDmrdGV3osWCmdNWH4O52DFaR_efU",
    authDomain: "nafs-olom-maha.firebaseapp.com",
    projectId: "nafs-olom-maha",
    storageBucket: "nafs-olom-maha.firebasestorage.app",
    messagingSenderId: "456478266713",
    appId: "1:456478266713:web:87a3d54e346fc6ea1f2848",
    measurementId: "G-P77EGJ3QQ8"
  };

  firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();
  const col = db.collection("storage");

  window.storage = {
    async get(key) {
      try {
        const doc = await col.doc(key).get();
        if (!doc.exists) return null;
        const data = doc.data();
        return { key, value: data.value, shared: !!data.shared };
      } catch (e) {
        console.error("storage.get error:", e);
        return null;
      }
    },

    async set(key, value, shared) {
      try {
        await col.doc(key).set({
          value,
          shared: !!shared,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        return { key, value, shared: !!shared };
      } catch (e) {
        console.error("storage.set error:", e);
        return null;
      }
    },

    async delete(key, shared) {
      try {
        await col.doc(key).delete();
        return { key, deleted: true, shared: !!shared };
      } catch (e) {
        console.error("storage.delete error:", e);
        return null;
      }
    },

    async list(prefix, shared) {
      try {
        let q = col;
        if (prefix) {
          q = col
            .where(firebase.firestore.FieldPath.documentId(), ">=", prefix)
            .where(firebase.firestore.FieldPath.documentId(), "<", prefix + "\uf8ff");
        }
        const snap = await q.get();
        const keys = [];
        snap.forEach((d) => keys.push(d.id));
        return { keys, prefix, shared: !!shared };
      } catch (e) {
        console.error("storage.list error:", e);
        return null;
      }
    }
  };
})();
