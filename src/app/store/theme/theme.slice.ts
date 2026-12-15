import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'dark' | 'light';
export interface ThemeState {
  mode: ThemeMode;
}

const initialState: ThemeState = {
  mode: (sessionStorage.getItem('theme') as ThemeMode) || 'light',
};
const themeslice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      sessionStorage.setItem('theme', action.payload);
    },
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      sessionStorage.setItem('theme', state.mode);
    },
  },
});

export const { setTheme, toggleTheme } = themeslice.actions;
export default themeslice.reducer;
