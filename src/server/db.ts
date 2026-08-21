import { getFirestore } from 'firebase/firestore';
import { app } from '../lib/firebase.js';

const db = getFirestore(app);

export default db;

