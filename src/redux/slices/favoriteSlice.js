import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  favorites: [],
};

const favoriteSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const event = action.payload;

      const index = state.favorites.findIndex(
        item => item.event_date_id === event.event_date_id,
      );

      if (index !== -1) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(event);
      }
    },
  },
});

export const {toggleFavorite} = favoriteSlice.actions;
export default favoriteSlice.reducer;