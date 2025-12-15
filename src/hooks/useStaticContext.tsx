import { StaticContext } from '@/context/static-context';
import { useContext } from 'react';

// Custom hook to use the products context
export const useCategoryProductContext = () => {
  return useContext(StaticContext);
};
