import { Component } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `<div class="flex justify-center py-12" role="status" aria-label="Loading">
    <div class="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-accent"></div></div>`
})
export class LoadingSpinnerComponent {}
