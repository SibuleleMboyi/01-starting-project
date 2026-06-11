import { Component, inject, Input, OnInit } from '@angular/core';
import { Task } from './task.model';
import { CardComponent } from '../../shared/card/card.component';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CardComponent, DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent implements OnInit {
  @Input({ required: true }) task!: Task;
  private tasksService = inject(TasksService);

  // OR
  //constructor(private tasksService: TasksService) {}

  ngOnInit(): void {}

  public onCompleteTask() {
    this.tasksService.removeTask(this.task.id);
  }
}
