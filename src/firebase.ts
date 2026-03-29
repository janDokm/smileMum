import { initializeApp } from "firebase/app";
import { getFirestore }  from "firebase/firestore";

export const db = getFirestore(
    initializeApp({
        apiKey:             "AIzaSyCp3jWAKrm18IOiTjogh3ULnpkkoPBIfpg",
        authDomain:         "smilemum.firebaseapp.com",
        projectId:          "smilemum",
        storageBucket:      "smilemum.firebasestorage.app",
        messagingSenderId:  "174089087876",
        appId:              "1:174089087876:web:00912bd8d237b02c748bd1",
        })
);