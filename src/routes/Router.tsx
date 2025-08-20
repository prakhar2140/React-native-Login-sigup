import React, { useContext, useEffect, useState } from 'react';
import AppwriteContext from '../appwrite/AppwriteContext';
import Loading from '../components/Loading';
import Appstack from './Appstack';
import Authstack from './Authstack';

export const Router = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { appwrite, isLoggedIn, setIsLoggedIn } = useContext(AppwriteContext);

  useEffect(() => {
    appwrite
      .getCurrentUser()
      .then(response => {
        setIsLoading(false);
        if (response) {
          setIsLoggedIn(true);
        }
      })
      .catch(() => {
        setIsLoading(false);
        setIsLoggedIn(false);
      });
  }, [appwrite, setIsLoggedIn]);

  if (isLoading) {
    return <Loading />;
  }

  return isLoggedIn ? <Appstack /> : <Authstack />;
};
