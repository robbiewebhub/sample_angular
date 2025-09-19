import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
})
export class AboutPage implements OnInit {

  constructor(
    private location: Location,
  ) { }

  version = '2.9.2';

  ngOnInit() { }

  goBack() {
    this.location.back();
  }
}
