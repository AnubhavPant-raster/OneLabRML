import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { FeedbackService } from "../../services/feedback.service";

@Component({
  selector: "app-logout-feedback-dialog",
  templateUrl: "./logout-feedback-dialog.component.html",
  styleUrls: ["./logout-feedback-dialog.component.scss"],
})
export class LogoutFeedbackDialogComponent {
  stars = [1, 2, 3, 4, 5];

  rating = 4;
  description = "";

  isSubmitting = false;
  errorMessage = "";

  constructor(
    private dialogRef: MatDialogRef<LogoutFeedbackDialogComponent>,
    private feedbackService: FeedbackService,
  ) {}

  setRating(value: number): void {
    if (value >= 4 && value <= 5) {
      this.rating = value;
    }
  }

  submitFeedback(): void {
    if (this.rating < 4 || this.isSubmitting) {
      return;
    }

    const storedUserId = localStorage.getItem("loggedInUser");

    console.log("Stored userId:", storedUserId);
    console.log("All localStorage:", { ...localStorage });

    const userid = Number(storedUserId);

    if (!storedUserId || !Number.isInteger(userid) || userid <= 0) {
      this.errorMessage = "Unable to identify the logged-in user.";
      return;
    }

    const userFeedback = {
      userid: userid,
      rating: this.rating,
      feedback: this.description.trim(),
    };

    this.isSubmitting = true;
    this.errorMessage = "";

    this.feedbackService.submitFeedback(userFeedback).subscribe({
      next: (response) => {
        console.log("Feedback saved:", response);
        this.dialogRef.close(response);
      },
      error: (error) => {
        console.error("Feedback API error:", error);
        this.isSubmitting = false;
        this.errorMessage = "Unable to submit feedback. Please try again.";
      },
    });
  }

  closeDialog(): void {
    this.dialogRef.close(null);
  }
}
