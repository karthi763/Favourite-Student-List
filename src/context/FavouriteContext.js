import React, { createContext, useContext, useState } from "react";

const FavouriteContext = createContext();

export function FavouriteProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  function addFavourite(student) {
    const alreadyExists = favourites.find((s) => s.id === student.id);
    if (!alreadyExists) {
      setFavourites([...favourites, student]);
    }
  }

  function removeFavourite(studentId) {
    setFavourites(favourites.filter((s) => s.id !== studentId));
  }

  function isFavourite(studentId) {
    return !!favourites.find((s) => s.id === studentId);
  }

  return (
    <FavouriteContext.Provider value={{ favourites, addFavourite, removeFavourite, isFavourite }}>
      {children}
    </FavouriteContext.Provider>
  );
}

export function useFavourite() {
  return useContext(FavouriteContext);
}

export default FavouriteContext;
