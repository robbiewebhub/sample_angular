import { Component, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-back-button',
  templateUrl: './back-button.component.html',
  styleUrls: ['./back-button.component.scss'],
})
export class BackButtonComponent implements OnInit {

  windowWidth = window.innerWidth;
  @Input() handleLocal = false;
  @Output() buttonPressed = new EventEmitter<boolean>();
  @HostListener('window:resize', ['$event'])

  onResize(event) {
    this.windowWidth = event.target.innerWidth;
  }

  constructor(
    private location: Location,
    private router: Router,
  ) { }

  ngOnInit() { }

  back() {
    this.buttonPressed.emit(true);
    console.log(this.handleLocal)
    if (!this.handleLocal) {
      console.log('handfl')
      this.location.back();
    }
  }

  goToHome() {
    console.log('home');
    this.buttonPressed.emit(true);
    this.router.navigateByUrl('/topics');
    sessionStorage.setItem('backToSearch', '0');
    sessionStorage.setItem('backToChangelog', '0');
  }
}
