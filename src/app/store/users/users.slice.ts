import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../models/user.model';

export interface UsersState {
  users: User[];
  selectedUser: User | null;
  total: number;
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  users: [],
  selectedUser: null,
  total: 0,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    usersStart: (state) => {
      ((state.loading = true), (state.error = null));
    },

    usersSuccess: (state, action: PayloadAction<{ users: User[]; total: number }>) => {
      state.users = action.payload.users;
      state.total = action.payload.total;
      state.loading = false;
      state.error = null;
    },

    usersFaliure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    addUserSuccess: (state, action: PayloadAction<User>) => {
      state.users.unshift(action.payload);
      state.total += 1;
    },

    updateUsersSuccess: (state, action: PayloadAction<User>) => {
      state.users = state.users.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
      state.selectedUser = action.payload;
    },

    deleteUserSuccess: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter((user) => user.id !== action.payload);
      state.total = Math.max(0, state.total - 1);
    },

    setSelectedUser: (state, action: PayloadAction<User | null>) => {
      state.selectedUser = action.payload;
    },
    clearUsersError: (state) => {
      state.error = null;
    },
  },
});

export const {
  usersStart,
  usersSuccess,
  usersFaliure,
  addUserSuccess,
  updateUsersSuccess,
  deleteUserSuccess,
  setSelectedUser,
  clearUsersError,
} = userSlice.actions;

export default userSlice.reducer;
