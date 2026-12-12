import { Component, inject, OnInit } from '@angular/core';
import { Redux, User } from '../../core/services';
import {
  addUserSuccess,
  setSelectedUser,
  updateUsersSuccess,
  usersFaliure,
  usersStart,
  usersSuccess,
} from '../../store/users/users.slice';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, Validators } from '@angular/forms';
import { FormConfig } from '../../models/dynamic-form.model';
import { UsersResponse, User as UserInterface } from '../../models/user.model';
import { DynamicForm } from '../../shared/components/dynamic-form/dynamic-form';

@Component({
  selector: 'app-users',
  imports: [CommonModule, FormsModule, DynamicForm],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  Math = Math;
  private userService = inject(User);
  private redux = inject(Redux);

  users$ = this.redux.users$;

  searchTerm = '';
  currentPage = 1;
  pageSize = 10;
  showForm = false;
  isEditMode = false;

  selectedUserId: number | null = null;
  selectedUser: UserInterface | null = null;

  userFormConfig: FormConfig = {
    title: 'Add User',
    submitLabel: 'Create User',
    fields: [
      {
        name: 'firstName',
        label: 'First Name',
        type: 'text',
        placeholder: 'Enter first name',
        validators: [Validators.required],
      },
      {
        name: 'lastName',
        label: 'Last Name',
        type: 'text',
        placeholder: 'Enter last name',
        validators: [Validators.required],
      },
      {
        name: 'age',
        label: 'Age',
        type: 'number',
        placeholder: 'Enter age',
        validators: [Validators.required, Validators.min(18)],
      },
      {
        name: 'gender',
        label: 'Gender',
        type: 'select',
        placeholder: 'Select gender',
        validators: [Validators.required],
        options: [
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' },
        ],
      },
      {
        name: 'email',
        label: 'Email',
        type: 'email',
        placeholder: 'Enter email',
        validators: [Validators.required, Validators.email],
      },
      {
        name: 'username',
        label: 'Username',
        type: 'text',
        placeholder: 'Enter username',
        validators: [Validators.required, Validators.minLength(4)],
      },
    ],
  };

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
  saveUser(payload: any): void {
    if (this.isEditMode && this.selectedUserId !== null) {
      this.userService.updateUser(this.selectedUserId, payload).subscribe({
        next: (res) => {
          this.redux.dispatch(updateUsersSuccess(res));
          this.closeForm();
        },
        error: () => {
          alert('unable to update user');
        },
      });
    } else {
      this.userService.createUser(payload).subscribe({
        next: (res) => {
          this.redux.dispatch(addUserSuccess(res));
          this.closeForm();
        },
        error: () => {
          alert('Unable to create user.');
        },
      });
    }
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadUsers();
  }

  changePage(page: number): void {
    this.currentPage = page;
    this.loadUsers();
  }

  openAddUser() {
    console.log('enter');

    this.showForm = false;
    this.selectedUser = null;
    this.selectedUserId = null;
    this.userFormConfig = {
      ...this.userFormConfig,
      title: 'Add User',
      submitLabel: 'Create User',
    };
    this.showForm = true;
  }

  openEditUser(user: UserInterface) {
    this.showForm = true;
    this.isEditMode = true;
    this.selectedUser = user;
    this.selectedUserId = user.id;

    this.userFormConfig = {
      ...this.userFormConfig,
      title: 'Edit User',
      submitLabel: 'Update User',
    };

    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.selectedUser = null;
    this.selectedUserId = null;

    this.redux.dispatch(setSelectedUser(null));
  }
}
