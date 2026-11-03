import { Component } from '@angular/core';
import { signal } from '@angular/core';

@Component({
  selector: 'app-child-template-reference',
  imports: [],
  templateUrl: './child-template-reference.html',
  styleUrl: './child-template-reference.scss',
})
export class ChildTemplateReference {
  // Q: Create a Timer Component (child), this component will be used to display a timer and count seconds, the parent component will control the counter using #timerRef
  counter = 0;
  increment() {
    this.counter++;
  }
  decrement() {
    this.counter--;
  }
  reset() {
    this.counter = 0;
  }

  // Solving the question as a timer (works if i used a signal)
  timer = signal(0);
  decrementSeconds() {
    this.timer.update((c) => c - 1);
  }
  interval!: NodeJS.Timeout;
  pauseDisplay = 'inline-block';
  continueDisplay = 'none';

  startTimer(seconds: number) {
    this.timer.set(seconds);
    this.runTimerLoop();
  }

  pauseTimer() {
    this.pauseDisplay = 'none';
    this.continueDisplay = 'inline-block';
    clearInterval(this.interval);
  }

  continueTimer() {
    this.pauseDisplay = 'inline-block';
    this.continueDisplay = 'none';
    this.runTimerLoop();
  }

  runTimerLoop() {
    this.interval = setInterval(() => {
      if (this.timer() > 0) {
        this.decrementSeconds();
      } else {
        clearInterval(this.interval);
      }
    }, 1000);
  }
}
