import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HTTP_INTERCEPTORS,
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InterceptorService implements HttpInterceptor {
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const noToken = req.headers.get('no-token');
    /* if (!noToken) {
      const headers = req.headers.append(
        'Authorization',
        `Basic ` + btoa(`${environment.username}:${environment.password}`)
      );
      const authReq = req.clone({ headers });
      return next.handle(authReq);
    } else {
      const authReq = req.clone();
      return next.handle(authReq);
    } */
    const authReq = req.clone();
    return next.handle(authReq);
  }
}

export const authInterceptor = {
  provide: HTTP_INTERCEPTORS,
  useClass: InterceptorService,
  multi: true,
};
