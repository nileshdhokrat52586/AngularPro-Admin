import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { Redux } from '../../core/services';
import { setTheme, ThemeMode } from '../../store/theme/theme.slice';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
interface AppSettings {
  notificationsEnabled: boolean;
  selectedLanguage: string;
  selectedTimezone: string;
}
@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings implements OnInit {
  private redux = inject(Redux);
  private destroyRef = inject(DestroyRef);

  currentTheme: ThemeMode = 'light';
  notificationsEnabled = true;
  selectedLanguage = 'en';
  selectedTimezone = 'Asia/Kolkata';

  languages = [
    { label: 'english', value: 'en' },
    { label: 'Hindi', value: 'hi' },
    { label: 'Marathi', value: 'mr' },
  ];

  timezones = [
    { label: 'India Standard Time (IST)', value: 'Asia/Kolkata' },
    { label: 'UTC', value: 'UTC' },
    { label: 'Eastern Time (ET)', value: 'America/New_York' },
  ];

  ngOnInit(): void {
    this.loadSettings();

    this.redux.theme$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((state) => {
      this.currentTheme = state.mode;
    });
  }

  toggleNotifications() {
    this.notificationsEnabled = !this.notificationsEnabled;
  }

  loadSettings() {
    const savedSettings = localStorage.getItem('angularpro_settings');

    if (!savedSettings) return;

    try {
      const settings: AppSettings = JSON.parse(savedSettings);
      console.log(settings);
      console.log(
        'Matching option:',
        this.timezones.some((t) => t.value === this.selectedTimezone),
      );

      this.notificationsEnabled = settings.notificationsEnabled;
      this.selectedLanguage = settings.selectedLanguage;
      this.selectedTimezone = settings.selectedTimezone;
      console.log('Saved timezone:', this.selectedTimezone);
      console.log(
        'Available timezones:',
        this.timezones.map((t) => t.value),
      );
    } catch {
      console.error('Unable to load saved settings');
    }
  }

  saveSettings(): void {
    const settings: AppSettings = {
      notificationsEnabled: this.notificationsEnabled,
      selectedLanguage: this.selectedLanguage,
      selectedTimezone: this.selectedTimezone,
    };
    localStorage.setItem('angularpro_settings', JSON.stringify(settings));
    alert('Settings saved successfully!');
  }

  changeTheme(theme: ThemeMode) {
    this.redux.dispatch(setTheme(theme));
  }
}
