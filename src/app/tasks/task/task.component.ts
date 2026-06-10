import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Task } from './task.model';
import { CardComponent } from '../../shared/card/card.component';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent implements OnInit {
  @Input({ required: true }) task!: Task;
  @Output() complete = new EventEmitter<string>();

  ngOnInit(): void {}

  public onCompleteTask() {
    this.complete.emit(this.task.id);
  }
}
