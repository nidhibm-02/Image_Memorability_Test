// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCo5VcjfE4A996HBimFIf-VcF0KMuaqnak",
  authDomain: "image-memorability-test.firebaseapp.com",
  projectId: "image-memorability-test",
  storageBucket: "image-memorability-test.firebasestorage.app",
  messagingSenderId: "711987093245",
  appId: "1:711987093245:web:5fdc357fbb78105471e894"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();