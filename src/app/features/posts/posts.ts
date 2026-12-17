import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Post } from '../../core/services/post.service';
import { NotificationService, Redux } from '../../core/services';
import {
  addPostSuccess,
  deletePostSuccess,
  postsFailure,
  postsStart,
  postsSuccess,
  updatePostSuccess,
} from '../../store/posts/posts.slice';
import { FormsModule, Validators } from '@angular/forms';
import { LucideAngularModule, Pencil, Tags, Trash2 } from 'lucide-angular';
import { PostResponse, Post as PostInterface } from '../../models/post.model';
import { FormConfig } from '../../models/dynamic-form.model';
import { DynamicForm } from '../../shared/components/dynamic-form/dynamic-form';
import { PostDetails } from '../post-details/post-details';
import { ConfirmDialog } from '../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-posts',
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    DynamicForm,
    PostDetails,
    ConfirmDialog,
  ],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts implements OnInit {
  private postService = inject(Post);
  private redux = inject(Redux);
  private notificationService = inject(NotificationService);

  posts$ = this.redux.posts$;
  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;

  searchTerm = '';
  currentPage = 1;
  pageSize = 10;
  totalPost = 0;
  Math = Math;
  openPost = false;
  isEdit = false;
  selectedPost: PostInterface | null = null;
  showDetailsModel = false;
  showDeleteDialog = false;
  deleteMessage = '';

  formConfig: FormConfig = {
    title: 'Add Post',
    submitLabel: 'Create Post',
    fields: [
      {
        label: 'Title',
        name: 'title',
        type: 'text',
        placeholder: 'Enter post title',
        validators: [Validators.required],
      },
      {
        label: 'Description',
        name: 'body',
        type: 'textarea',
        placeholder: 'Enter post description',
        validators: [Validators.required, Validators.minLength(10)],
      },
      {
        label: 'User ID',
        name: 'userId',
        type: 'number',
        validators: [Validators.required, Validators.min(1)],
      },
      {
        label: 'Tags',
        name: 'tags',
        type: 'text',
        placeholder: 'angular,frontend, develoment',
        hint: 'Separate multiple tags with commas',
      },
    ],
  };

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    const skip = (this.currentPage - 1) * this.pageSize;
    this.redux.dispatch(postsStart());
    const request = this.searchTerm.trim()
      ? this.postService.searchPost(this.searchTerm.trim(), this.pageSize, skip)
      : this.postService.getPosts(this.pageSize, skip);
    request.subscribe({
      next: (res) => {
        this.totalPost = res.total;
        this.redux.dispatch(
          postsSuccess({
            posts: res.posts,
            total: res.total,
          }),
        );
      },
      error: () => {
        this.redux.dispatch(postsFailure('Unble to load posts'));
      },
    });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadPosts();
  }

  changePage(page: number): void {
    if (page < 1) return;

    const totalPages = this.Math.ceil(this.totalPost / this.pageSize);

    if (page > totalPages) return;

    this.currentPage = page;
    this.loadPosts();
  }

  openAddPost() {
    this.selectedPost = null;
    this.openPost = true;
    this.isEdit = false;
  }

  openPostDetails(post: PostInterface) {
    console.log(post);

    this.selectedPost = post;
    this.showDetailsModel = true;
    this.isEdit = false;
  }
  openDelete(post: PostInterface) {
    this.deleteMessage = 'Are you sure you want to delete this post';
    this.selectedPost = post;
    this.showDeleteDialog = true;
  }
  cancelDelete() {
    this.showDeleteDialog = false;
    this.selectedPost = null;
    this.deleteMessage = '';
  }
  closePostDetails() {
    this.selectedPost = null;
    this.showDetailsModel = false;
  }

  openEditPost(post: PostInterface) {
    console.log(post);

    this.selectedPost = post;
    this.openPost = true;
    this.isEdit = true;
    this.formConfig = {
      ...this.formConfig,
      title: 'Edit Post',
      submitLabel: 'Update Post',
    };
  }

  savePost(payload: PostInterface) {
    console.log(payload, this.selectedPost);

    if (this.isEdit && this.selectedPost) {
      this.postService.updatePost(this.selectedPost.id, payload).subscribe({
        next: (res) => {
          this.redux.dispatch(updatePostSuccess(res));
          this.notificationService.addNotification(
            'Post Updated',
            `"${res.title}" was updated successfully.`,
            'post',
          );

          this.notificationService.addActivity(
            'Post Updated',
            `Updated post "${res.title}".`,
            'post',
          );
          this.openPost = false;
        },
        error: (err) => {
          console.error('Update post failed: ', err);
        },
      });
    } else {
      this.postService.createPost(payload).subscribe({
        next: (res) => {
          this.redux.dispatch(addPostSuccess(res));
          this.notificationService.addNotification(
            'Post Created',
            `"${res.title}" was created successfully.`,
            'post',
          );

          this.notificationService.addActivity(
            'Post Created',
            `Created post "${res.title}".`,
            'post',
          );
        },
        error: (err) => {
          console.error('create post failed:', err);
        },
        complete: () => {
          this.openPost = false;
          this.isEdit = false;
        },
      });
    }
  }

  deletePost(post: PostInterface) {
    this.postService.deletePost(post.id).subscribe({
      next: (res) => {
        this.redux.dispatch(deletePostSuccess(post.id));
        this.showDeleteDialog = false;
        this.notificationService.addNotification(
          'Post Deleted',
          `"${post.title}" was deleted successfully.`,
          'post',
        );

        this.notificationService.addActivity(
          'Post Deleted',
          `Deleted post "${post.title}".`,
          'post',
        );
      },
      error: () => {
        console.error('Unable to delete post. Please try again.');
        this.showDeleteDialog = false;
      },
    });
  }

  closePost() {
    this.openPost = false;
  }
}
