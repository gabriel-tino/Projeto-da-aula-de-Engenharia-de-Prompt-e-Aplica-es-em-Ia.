import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { collection, query, where, onSnapshot, addDoc, Timestamp, deleteDoc, doc, setDoc } from 'firebase/firestore';

export interface SavedDesign {
  id: string;
  uid: string;
  name: string;
  color: string;
  size: number;
  radius: number;
  distance: number;
  intensity: number;
  blur: number;
  shape: 'flat' | 'concave' | 'convex' | 'pressed';
  curvature: number;
  hoverEffect: boolean;
  activeEffect: boolean;
  useVariables: boolean;
  createdAt: any;
}

interface NeumorphismState {
  color: string;
  size: number;
  radius: number;
  distance: number;
  intensity: number;
  blur: number;
  shape: 'flat' | 'concave' | 'convex' | 'pressed';
  curvature: number;
  hoverEffect: boolean;
  activeEffect: boolean;
  useVariables: boolean;
  user: User | null;
  isAuthReady: boolean;
  hasEntered: boolean;
  designs: SavedDesign[];
}

interface NeumorphismContextType {
  state: NeumorphismState;
  setState: React.Dispatch<React.SetStateAction<NeumorphismState>>;
  saveDesign: (name: string) => Promise<void>;
  deleteDesign: (id: string) => Promise<void>;
  loadDesign: (design: SavedDesign) => void;
  enterApp: () => void;
  logoutApp: () => Promise<void>;
}

const defaultState: NeumorphismState = {
  color: '#e0e0e0',
  size: 300,
  radius: 50,
  distance: 20,
  intensity: 0.15,
  blur: 40,
  shape: 'flat',
  curvature: 0.1,
  hoverEffect: false,
  activeEffect: false,
  useVariables: false,
  user: null,
  isAuthReady: false,
  hasEntered: false,
  designs: [],
};

const NeumorphismContext = createContext<NeumorphismContextType | undefined>(undefined);

export const NeumorphismProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<NeumorphismState>(defaultState);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setState(prev => ({ ...prev, user, isAuthReady: true }));
      
      // Update user profile in Firestore
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        setDoc(userRef, {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          lastLogin: Timestamp.now()
        }, { merge: true }).catch(err => handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`));
      }
    });
    return () => unsubscribe();
  }, []);

  // Designs Listener
  useEffect(() => {
    if (state.user) {
      const q = query(collection(db, 'designs'), where('uid', '==', state.user.uid));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const designs = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as SavedDesign[];
        setState(prev => ({ ...prev, designs }));
      }, (error) => {
        handleFirestoreError(error, OperationType.LIST, 'designs');
      });
      return () => unsubscribe();
    } else {
      setState(prev => ({ ...prev, designs: [] }));
    }
  }, [state.user]);

  const saveDesign = async (name: string) => {
    if (!state.user) return;
    const path = 'designs';
    try {
      await addDoc(collection(db, path), {
        uid: state.user.uid,
        name,
        color: state.color,
        size: state.size,
        radius: state.radius,
        distance: state.distance,
        intensity: state.intensity,
        blur: state.blur,
        shape: state.shape,
        curvature: state.curvature,
        hoverEffect: state.hoverEffect,
        activeEffect: state.activeEffect,
        useVariables: state.useVariables,
        createdAt: Timestamp.now()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const deleteDesign = async (id: string) => {
    const path = `designs/${id}`;
    try {
      await deleteDoc(doc(db, 'designs', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const loadDesign = (design: SavedDesign) => {
    setState(prev => ({
      ...prev,
      color: design.color,
      size: design.size,
      radius: design.radius,
      distance: design.distance,
      intensity: design.intensity,
      blur: design.blur,
      shape: design.shape,
      curvature: design.curvature,
      hoverEffect: design.hoverEffect,
      activeEffect: design.activeEffect,
      useVariables: design.useVariables
    }));
  };

  const enterApp = () => {
    setState(prev => ({ ...prev, hasEntered: true }));
  };

  const logoutApp = async () => {
    const { logout } = await import('../lib/firebase');
    await logout();
    setState(prev => ({ ...prev, hasEntered: false, user: null }));
  };

  return (
    <NeumorphismContext.Provider value={{ state, setState, saveDesign, deleteDesign, loadDesign, enterApp, logoutApp }}>
      {children}
    </NeumorphismContext.Provider>
  );
};

export const useNeumorphism = () => {
  const context = useContext(NeumorphismContext);
  if (!context) {
    throw new Error('useNeumorphism must be used within a NeumorphismProvider');
  }
  return context;
};
