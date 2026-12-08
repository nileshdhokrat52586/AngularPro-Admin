import { Component, inject } from '@angular/core';
import { Dashboard as DashboardService, Redux } from '../../core/services';
import {
  dashboardFailure,
  dashboardStart,
  dashboardSuccess,
} from '../../store/dashboard/dashboard.slice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private dashboardService = inject(DashboardService);
  private redux = inject(Redux);

  dashboard$ = this.redux.dashboard$;

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    console.log('load dashboard');

    this.redux.dispatch(dashboardStart());

    this.dashboardService.getAllUsers().subscribe({
      next: (usersResponse) => {
        this.dashboardService.getAllPost().subscribe({
          next: (postsResponse) => {
            console.log(postsResponse);

            const totalLikes = postsResponse.posts.reduce((total, post) => {
              console.log(total);

              return total + post.reactions.likes;
            }, 0);
            const totalViews = postsResponse.posts.reduce((total, post) => {
              console.log(total, post);

              return total + post.views;
            }, 0);

            this.redux.dispatch(
              dashboardSuccess({
                stats: {
                  totalPosts: postsResponse.total,
                  totalUsers: usersResponse.total,
                  totalLikes,
                  totalViews,
                },
                users: usersResponse.users.slice(0, 5),
                posts: postsResponse.posts.slice(0, 5),
              }),
            );
          },
          error: () => {
            this.redux.dispatch(dashboardFailure('Unable to load dashboard posts.'));
          },
        });
      },
      error: () => {
        this.redux.dispatch(dashboardFailure('Unable to load dashboard users.'));
      },
    });
  }
}
