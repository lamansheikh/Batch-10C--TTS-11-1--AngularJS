import { Component } from '@angular/core';
import { Header } from '../../header/header';
import { Footer } from '../../footer/footer';
import { Deals } from '../deals/deals';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, Deals],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
