import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { Redux } from './core/services';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('angularpro-admin');
  private redux = inject(Redux);

  ngOnInit() {
    this.redux.theme$.subscribe((theme) => {
      document.documentElement.classList.toggle('dark', theme.mode === 'dark');
    });
  }
}
