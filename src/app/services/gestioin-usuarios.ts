import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class GestioinUsuarios {
  private urlBase = 'https://randomuser.me/api/';

  constructor(private http: HttpClient) { }

  obtenerUsuarios(cantidad: number): Observable<any> {
    return this.http.get<any>(this.urlBase + '?results=' + cantidad + '&nat=es,mx');
  }
}

