import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './chat-window.component.html',
  styleUrl: './chat-window.component.scss',
})
export class ChatWindowComponent {
  messageForm = new FormGroup({
    message: new FormControl('', Validators.required),
  });

  messages = [
    {
      type: 'other',
      name: 'Alice Johnson',
      avatarUrl: '',
      text: 'Hi there! How can I help you today?',
    },
    {
      type: 'self',
      name: 'Me',
      avatarUrl: 'assets/me.png',
      text: 'Hello! I have a question about my order.',
    },
    {
      type: 'other',
      name: 'Alice Johnson',
      avatarUrl: '',
      text: 'Sure, what would you like to know?',
    },
    {
      type: 'self',
      name: 'Me',
      avatarUrl: 'assets/me.png',
      text: 'When will it be delivered?',
    },
  ];

  submitMessage() {
    const message = this.messageForm.get('message');
    if (!message?.value) return;
    this.messages.push({
      avatarUrl: '',
      name: 'someone',
      text: message.value,
      type: 'self',
    });
    message.setValue('');
    return false;
  }
}
