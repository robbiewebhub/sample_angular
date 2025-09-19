import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { AuthService } from './services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanLoad {

  constructor(
    private auth: AuthService,
    private router: Router,
  ) { }

  canLoad(
    route: Route,
    segments: UrlSegment[]
  ): Observable<boolean> | Promise<boolean> | boolean {
    const url = this.router.getCurrentNavigation().extractedUrl.toString();
    return this.check(url);
  }

  check(
    url: string,
  ): Observable<boolean> {
    return this.auth.check()
      .pipe(
        switchMap((loggedIn) => {
          if (!loggedIn) {
            sessionStorage.setItem('redirectUrl', url);
            this.router.navigate(['/launch']);
            return of(false);
          }

          return of(true);
        })
      );
  }
}
