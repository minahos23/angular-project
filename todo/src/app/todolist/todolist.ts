import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ToItem } from '../ToDoItem';
@Component({
  selector: 'app-todolist',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './todolist.html',
  styleUrls: ['./todolist.css'],
  
})
export class TodolistComponent {
  taskArray: ToItem[] = [];
  onDelete(index: number) {
    this.taskArray.splice(index, 1);
    console.log(index);

  }
 OnSubmit(form: NgForm) {
    this.taskArray.push({
      taskname: form.controls['task'].value,
      deadline: form.controls['date'].value, 
      isCompleted: false
    });
    form.reset();
  }
  onCheck(index: number) {
    this.taskArray[index].isCompleted = !this.taskArray[index].isCompleted;
        console.log( this.taskArray);

  }

}