import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sobre',
  standalone: true,
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  imports: [IonicModule, CommonModule, RouterModule],
})
export class SobrePage {}