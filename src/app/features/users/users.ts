import { Component, inject, OnInit } from '@angular/core';
import { Redux, User } from '../../core/services';
import { usersFaliure, usersStart, usersSuccess } from '../../store/users/users.slice';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  Math = Math;
  private userService = inject(User);
  private redux = inject(Redux);
  private fb = inject(FormBuilder);

  users$ = this.redux.users$;

  searchTerm = '';
  currentPage = 1;
  pageSize = 10;

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.redux.dispatch(usersStart());
    const skip = (this.currentPage - 1) * this.pageSize;

    this.userService.getUsers(this.pageSize, skip).subscribe({
      next: (res) => {
        this.redux.dispatch(
          usersSuccess({
            users: res.users,
            total: res.total,
          }),
        );
      },
      error: (err) => {
        this.redux.dispatch(usersFaliure('Unable to load users. Please try again.'));
      },
    });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadUsers();
  }

  changePage(page: number): void {
    this.currentPage = page;
    this.loadUsers();
  }
}
