import { Component, OnInit } from '@angular/core';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';
import { FormsModule } from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';

@Component({
  selector: 'app-tasks',
  imports: [FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  tasks: Task[] = [];
  newTask: Task = {};
  isProcessing = false;

  constructor(
    private tasksService: TasksService
  ) {
  }

  addTask() {
    if (this.newTask.title === undefined) {
      return;
    }

    this.newTask.completed = false;
    this.newTask.archived = false;
    this.tasks.unshift(this.newTask);

    this.tasksService.post(this.newTask).subscribe((task: Task) =>{
      this.newTask = {};
      this.ngOnInit();
    })
  }

  handleChange(task: Task) {
    this.tasksService.put(task).subscribe({
      error: err => {
        alert(err);
        this.ngOnInit();
      }
    })
  }

  archiveCompleted() {
    const observables: Observable<any>[] = [];
    for (const task of this.tasks) {
      if (!task.completed){
        continue;
      }
      task.archived = true;
      observables.push(this.tasksService.put(task));
    }

    forkJoin(observables).subscribe(() => {
      this.ngOnInit();
    });
  }

  ngOnInit(): void {
    this.tasksService.index().subscribe((tasks:Task[]) => {
      this.tasks = tasks
    })
  }
}
