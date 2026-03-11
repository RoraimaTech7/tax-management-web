import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  return localStorage.getItem('isLoggedIn') === 'true' ? true : router.navigate(['/login']);
};