import { Component } from '@angular/core';
import { MessagesService } from '../messages-service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [NgIf,NgFor],
  templateUrl: './messages.html',
  styleUrl: './messages.css',
})
export class Messages {

  constructor(public messageService: MessagesService) {}

}
