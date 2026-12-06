import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Task} from './task';

@Injectable({
  providedIn: 'root',
})
export class Tasks {

  constructor(
    private http: HttpClient,
  ) {
  }

  public index(archived = false): Observable<Task[]> {
    return this.http.get<Task[]>(`http://localhost:46637/todos?archived=${archived}`);
  }

  public post(task: Task): Observable<Task> {
    return this.http.post<Task>('http://localhost:46637/todos', task);
  }

  public put(task: Task): Observable<Task> {
    return this.http.put<Task>(`http://localhost:46637/todos/${task.id}`, task);
  }

  public delete(task: Task): Observable<any> {
    return this.http.delete<any>(`http://localhost:46637/todos/${task.id}`);
  }
}
