import { Component, Input, OnInit } from '@angular/core';

interface Task {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string;
}

// OR
// type Task2 = {
//   id: string,
//   userId: string,
//   title: string,
//   summary: string,
//   dueDate: string,
// };

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent implements OnInit {
  @Input({ required: true }) task!: Task;

  ngOnInit(): void {}
}
