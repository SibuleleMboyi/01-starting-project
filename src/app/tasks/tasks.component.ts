import { Component, Input } from '@angular/core';
import { TaskComponent } from './task/task.component';
import { type NewTaskData } from './task/task.model';
import { NewTaskComponent } from './new-task/new-task.component';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  @Input({ required: true }) userId!: string;
  @Input({ required: true }) name!: string;
  public isAddingTask: boolean = false;

  constructor(private tasksService: TasksService) {}

  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userId);
  }

  public onCompleteTask(id: string) {}

  public onStartAddTask() {
    this.isAddingTask = true;
  }

  public onCancelAddTask() {
    this.isAddingTask = false;
  }

  public onAddTask(taskData: NewTaskData) {
    this.isAddingTask = false;
  }
}
