import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL } from './api';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Employee } from '../models/employee';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

const httpOptionsUsingUrlEncoded = {
  headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' })
};

@Injectable({
  providedIn: 'root'
})

export class EmployeeService {
  endpoint: string = API_URL + '/employee';
  constructor(private httpClient: HttpClient) { }

  getEmployee(): Observable<Employee[]>{
    return this.httpClient.get<Employee[]>(this.endpoint)
    .pipe(
      tap(gaming => console.log('Employee retrieved!')),
      catchError(this.handleError<Employee[]>('Get all Employee failed'))
    );
  }
  /** Cuerpo urlencoded con los campos que enlaza la entidad Java (setName, setFileName, setDescription) */
  private body(employee: Employee): string {
    const b = new URLSearchParams();
    b.append('name', employee.name);
    b.append('fileName', employee.fileName);
    b.append('description', employee.description);
    return b.toString();
  }

  createEmployee(employee: Employee): Observable<Employee> {
    return this.httpClient.post<Employee>(this.endpoint, this.body(employee), httpOptionsUsingUrlEncoded)
      .pipe(catchError(this.handleError<Employee>('Create Employee failed')));
  }

  modifyEmployee(employee: Employee, id: number): Observable<Employee> {
    return this.httpClient.put<Employee>(this.endpoint + '/' + id, this.body(employee), httpOptionsUsingUrlEncoded)
      .pipe(catchError(this.handleError<Employee>('Modify Employee failed')));
  }

  deleteEmployee(id: number): Observable<Employee> {
    return this.httpClient.delete<Employee>(this.endpoint + '/' + id)
      .pipe(catchError(this.handleError<Employee>('Delete Employee failed')));
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(error);
      console.log(`${operation} failed: ${error.message}`);
      return of(result as T);
    };
  }
}