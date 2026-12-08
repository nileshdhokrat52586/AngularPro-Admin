import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DashboardPost, DashboardStats, DashboardUser } from '../../models/dashboard.model';

export interface DashboardState {
  stats: DashboardStats | null;
  users: DashboardUser[];
  posts: DashboardPost[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  stats: null,
  users: [],
  posts: [],
  loading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    dashboardStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    dashboardSuccess: (
      state,
      action: PayloadAction<{
        stats: DashboardStats;
        users: DashboardUser[];
        posts: DashboardPost[];
      }>,
    ) => {
      state.stats = action.payload.stats;
      state.users = action.payload.users;
      state.posts = action.payload.posts;
      state.loading = false;
      state.error = null;
    },
    dashboardFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { dashboardStart, dashboardSuccess, dashboardFailure } = dashboardSlice.actions;
export default dashboardSlice.reducer;
