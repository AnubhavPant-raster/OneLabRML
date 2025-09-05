import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { showMessage } from '../util/raster-utils';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private webSocket!: WebSocket;
  private url: string = '';
  public messages: BehaviorSubject<string> = new BehaviorSubject<string>('');

  constructor(private snackBar: MatSnackBar) { }

  public connect(ip: string, port: number) {
    this.url = `ws://${ip}:${port}/ws`; // Construct dynamic WebSocket URL
    console.log('Connecting to WebSocket:', this.url);

    this.webSocket = new WebSocket(this.url);

    this.webSocket.onopen = (event) => {
      console.log('WebSocket connection established:', event);
      this.messages.next('Connection Established');
      showMessage(this.snackBar, 'Printer Connection Established');
    };

    this.webSocket.onmessage = (event) => {
      console.log('Message received:', event.data);
      this.messages.next(event.data);
      showMessage(this.snackBar, event.data);
    };

    this.webSocket.onerror = (event) => {
      console.error('WebSocket error observed:', event);
      showMessage(this.snackBar, 'Invalid Printer Configurations');

    };

    this.webSocket.onclose = (event) => {
      console.log('WebSocket connection closed:', event);

    };
  }

  sendPrintDataToLocalPrinter(data: any) {
    if (this.webSocket && this.webSocket.readyState === WebSocket.OPEN) {
      const message = JSON.stringify(data);
      this.webSocket.send(message);
      console.log('Message sent successfully:', data);
    } else {
      console.error('WebSocket is not open. Message not sent:', data);
      showMessage(this.snackBar, 'Invalid Printer Configurations');
    }
  }

  disconnect() {
    if (this.webSocket) {
      this.webSocket.close();
    }
  }
}
