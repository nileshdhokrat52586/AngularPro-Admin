import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Post } from '../../core/services/post.service';
import { Redux } from '../../core/services';
import { postsFailure, postsStart, postsSuccess } from '../../store/posts/posts.slice';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Pencil, Trash2 } from 'lucide-angular';
import { PostResponse, Post as PostInterface } from '../../models/post.model';

@Component({
  selector: 'app-posts',
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts implements OnInit {
  private postService = inject(Post);
  private redux = inject(Redux);

  posts$ = this.redux.posts$;
  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;

  searchTerm = '';
  currentPage = 1;
  pageSize = 10;
  totalPost = 0;
  Math = Math;

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    const skip = (this.currentPage - 1) * this.pageSize;
    this.redux.dispatch(postsStart());
    this.postService.getPosts(this.pageSize, skip).subscribe({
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
  openEditPost(post: PostInterface) {}

  deletePost(post: PostInterface) {}
}
