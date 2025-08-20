import { Component } from '@angular/core';
import { TodolistComponent } from './todolist/todolist'; // or './todo/todo' if your folder is named 'todo'

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [TodolistComponent], 
})
export class App {}
