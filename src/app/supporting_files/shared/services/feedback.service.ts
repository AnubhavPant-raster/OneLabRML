import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { baseUrl } from '../util/constants';

export interface FeedbackRequest {
  userid: number;
  rating: number;
  feedback: string;
}

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  private url = `${baseUrl}feedback`;

//   storedUserId = localStorage.getItem("loggedInUser");

//   userid = Number(this.storedUserId);

  constructor(private http: HttpClient) {}

  submitFeedback(feedback: FeedbackRequest): Observable<any> {
    return this.http.post<any>(
      `${this.url}/submit`,
      feedback
    );
  }
}