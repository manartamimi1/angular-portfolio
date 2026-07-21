import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from "./shared/components/footer/footer";
import { About } from "./pages/about/about";
import { Contact } from "./pages/contact/contact";
import { Work } from "./pages/work/work";
import { Home } from "./pages/home/home";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Navbar, About, Contact, Work, Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
