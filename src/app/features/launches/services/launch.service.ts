import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Launch, CreateLaunchDto, UpdateLaunchDto } from '../models/launch.model';
import { Observable } from 'rxjs';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class LaunchService {
  private http = inject(HttpClient);
  private snackBar = inject(MatSnackBar);

  private apiUrl = `${environment.apiUri}/launches`;

  getLaunches(): Observable<Launch[]> {
    return this.http.get<Launch[]>(this.apiUrl).pipe(
      catchError((error: Error) => this.handleError(error, 'Could not load launches.'))
    );
  }

  getFavoriteLaunches(): Observable<Launch[]> {
    return this.http.get<Launch[]>(`${this.apiUrl}/favorites`).pipe(
      catchError((error: Error) => this.handleError(error, 'Could not load favorite launches.'))
    );
  }

  getLaunchById(id: string): Observable<Launch> {
    return this.http.get<Launch>(`${this.apiUrl}/${id}`).pipe(
      catchError((error: Error) => this.handleError(error, 'Could not load this launch.'))
    );
  }

  addLaunch(launch: CreateLaunchDto): Observable<Launch> {
    return this.http.post<Launch>(this.apiUrl, launch).pipe(
      catchError((error: Error) => this.handleError(error, 'Could not add this launch.'))
    );
  }

  updateLaunch(id: string, changes: UpdateLaunchDto): Observable<Launch> {
    return this.http.put<Launch>(`${this.apiUrl}/${id}`, changes).pipe(
      catchError((error: Error) => this.handleError(error, 'Could not update this launch.'))
    );
  }

  deleteLaunch(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError((error: Error) => this.handleError(error, 'Could not delete this launch.'))
    );
  }


  private handleError(error: Error, context: string): Observable<never> {
    const message = `${context} ${error.message}`;
    this.snackBar.open(message, 'Dismiss', { duration: 6000 });
    return throwError(() => error);
  }

}
