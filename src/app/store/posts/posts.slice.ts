import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../../models/post.model';

export interface PostState {
  posts: Post[];
  total: number;
  loading: boolean;
  error: string | null;
}

const initialState: PostState = {
  posts: [],
  total: 0,
  loading: false,
  error: null,
};

const postsSlice = createSlice({
  name: 'post',
  initialState,
  reducers: {
    postsStart: (state) => {
      ((state.loading = true), (state.error = null));
    },
    postsSuccess: (state, action: PayloadAction<{ posts: Post[]; total: number }>) => {
      state.posts = action.payload.posts;
      state.total = action.payload.total;
      state.loading = false;
      state.error = null;
    },
    postsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    addPostSuccess: (state, action: PayloadAction<Post>) => {
      state.posts.unshift(action.payload);
      state.total += 1;
    },
    updatePostSuccess: (state, action: PayloadAction<Post>) => {
      state.posts = state.posts.map((post) => {
        return post.id === action.payload.id ? { ...post, ...action.payload } : post;
      });
    },
    deletePostSuccess: (state, action: PayloadAction<number>) => {
      state.posts = state.posts.filter((post) => post.id !== action.payload);
      state.total = Math.max(0, state.total - 1);
    },
  },
});

export const {
  postsStart,
  postsSuccess,
  postsFailure,
  addPostSuccess,
  updatePostSuccess,
  deletePostSuccess,
} = postsSlice.actions;

export default postsSlice.reducer;
