import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-post-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-details.html',
  styleUrls: ['./post-details.css'],
})
export class PostDetails {
  @Input() post: Post | null = null;
  @Output() closePostDetails = new EventEmitter<void>();
}
