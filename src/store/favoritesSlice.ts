import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Event {
  event_id: number;
  event_name: string;
  description: string;
  event_profile_img: string;
  event_url: string;
  event_price_from: number;
  event_price_to: number;
  readable_from_date: string;
  readable_to_date: string;
  isFavorite: number;
  city: string;
  country: string;
  keywords: string[];
  danceStyles: Array<{ ds_id: number; ds_name: string }>;
  event_date_id: number;
}

interface FavoritesState {
  items: Event[];
}

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<Event>) => {
      const index = state.items.findIndex(
        (item) => item.event_date_id === action.payload.event_date_id
      );
      if (index >= 0) {
        // Remove from favorites
        state.items.splice(index, 1);
      } else {
        // Add to favorites
        state.items.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
