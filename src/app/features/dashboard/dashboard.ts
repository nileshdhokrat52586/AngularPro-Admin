import { Component, inject } from '@angular/core';
import { Dashboard as DashboardService, Redux } from '../../core/services';
import {
  dashboardFailure,
  dashboardStart,
  dashboardSuccess,
} from '../../store/dashboard/dashboard.slice';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private dashboardService = inject(DashboardService);
  private redux = inject(Redux);

  public userChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Users', 'Posts'],
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ['#6366f1', '#f97316'],
        hoverOffset: 4,
      },
    ],
  };

  public userChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  public likesChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Likes', 'Views'],
    datasets: [
      {
        label: 'Engagement',
        data: [0, 0],
        backgroundColor: ['#6366f1', '#10b981'],
      },
    ],
  };

  public likesChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  dashboard$ = this.redux.dashboard$;

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.redux.dispatch(dashboardStart());

    this.dashboardService.getAllUsers().subscribe({
      next: (usersResponse) => {
        this.dashboardService.getAllPost().subscribe({
          next: (postsResponse) => {
            console.log(postsResponse);

            const totalLikes = postsResponse.posts.reduce(
              (total, post) => total + post.reactions.likes,
              0,
            );
            const totalViews = postsResponse.posts.reduce((total, post) => total + post.views, 0);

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
            this.userChartData = {
              ...this.userChartData,
              datasets: [
                {
                  ...this.userChartData.datasets[0],
                  data: [usersResponse.total, postsResponse.total],
                },
              ],
            };
            this.likesChartData = {
              ...this.likesChartData,
              datasets: [
                {
                  ...this.likesChartData.datasets[0],
                  data: [totalLikes, totalViews],
                },
              ],
            };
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
