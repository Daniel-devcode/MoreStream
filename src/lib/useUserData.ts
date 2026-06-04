import { useState, useEffect, useCallback } from 'react';

export function useMyList() {
  const [myList, setMyList] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('user_my_list');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('user_my_list', JSON.stringify(myList));
  }, [myList]);

  const toggleItem = useCallback((id: string) => {
    setMyList(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  }, []);

  const isInList = useCallback((id: string) => myList.includes(id), [myList]);

  return { myList, toggleItem, isInList };
}

export function useContinueWatching() {
  const [continueWatching, setContinueWatching] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('user_continue_watching');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('user_continue_watching', JSON.stringify(continueWatching));
  }, [continueWatching]);

  const addToContinueWatching = useCallback((id: string) => {
    setContinueWatching(prev => {
      if (prev[0] === id) return prev; // Avoid unnecessary updates
      const filtered = prev.filter(i => i !== id);
      return [id, ...filtered].slice(0, 10);
    });
  }, []);

  return { continueWatching, addToContinueWatching };
}

export function useUserRatings() {
  const [ratings, setRatings] = useState<Record<string, number>>(() => {
    try {
      const stored = localStorage.getItem('user_ratings');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('user_ratings', JSON.stringify(ratings));
  }, [ratings]);

  const rateItem = useCallback((id: string, rating: number) => {
    setRatings(prev => ({...prev, [id]: rating}));
  }, []);

  return { ratings, rateItem };
}
