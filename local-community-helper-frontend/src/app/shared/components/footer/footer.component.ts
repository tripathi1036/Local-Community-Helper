import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `<footer class="mt-8 bg-primary-dark py-6 text-center text-sm text-blue-100">
    © {{ year }} Local Community Helper. Good help, close to home.</footer>`
})
export class FooterComponent { year = new Date().getFullYear(); }
