import { Component, signal } from '@angular/core';
import { RouterOutlet} from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Movies } from './movies/movies';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer,Movies],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  movies: any[] = [
    {
      movieName: "JAWAN",
    
      imageURl:"image6.jpg"
    },
    {
      movieName: "Kick",
      imageURl:"image1.jpg"
    },
    {
      movieName: "RA ONE",
      imageURl:"image7.jpg"
    },
    {
      movieName: "SkyForce",
      imageURl:"image8.jpg"
    },
    {
      movieName: "BhaiJaan",
      imageURl:"image12.jpg"
    },
    {
      movieName: "Keshari",
      imageURl:"image10.jpg"
    },
    {
      movieName: "RamSetu",
      imageURl:"image11.jpg"
    },
    {
      movieName: "Bhaijaan",
      imageURl:"image12.jpg"
    },
    
  ]
  mov: any[] = [
    {
      movieName: "Puspa",
      imageURl:"image15.jpg"
    },
    {
      movieName: "Salar",
      imageURl:"image16.jpg"
    },
    {
      movieName: "Radhe Shyam",
      imageURl:"image17.jpg"
    },
    {
      movieName: "RRR",
      imageURl:"image18.jpg"
    },
    {
      movieName: "Bahubali",
      imageURl:"image19.jpg"
    },
    {
      movieName: "KGF",
      imageURl:"image20.jpg"
    },
    {
      movieName: "RA ONE",
      imageURl:"image11.jpg"
    },
    {
      movieName: "Bahubal",
      imageURl:"image12.jpg"
    },
    
  ]

   hol: any[] = [
    {
      movieName: "Thor",
      imageURl:"thor.jpg"
    },
    {
      movieName: "Titanic",
      imageURl:"taitanic.jpg"
    },
    {
      movieName: "Iron Man",
      imageURl:"ironman.jpg"
    },
    {
      movieName: "Avengers",
      imageURl:"avengers.jpg"
    },
    {
      movieName: "Captan",
      imageURl:"captan.jpg"
    },
    {
      movieName: "Ant Man",
      imageURl:"antman.jpg"
    },
    {
      movieName: "Civil War",
      imageURl:"civilwar.jpg"
    },
    {
      movieName: "Bahubal",
      imageURl:"image12.jpg"
    },
    
  ]
   web: any[] = [
    {
      movieName: "Farzi",
      imageURl:"farzi.jpg"
    },
    {
      movieName: "Squid Game",
      imageURl:"squid.jpg"
    },
    {
      movieName: "Indori",
      imageURl:"indori.jpg"
    },
    {
      movieName: "Panchayat",
      imageURl:"panchayat.jpg"
    },
    {
      movieName: "Taza Khabar",
      imageURl:"tazakhabar.jpg"
    },
    {
      movieName: "High Way",
      imageURl:"highway.jpg"
    },
    {
      movieName: "Civil War",
      imageURl:"civilwar.jpg"
    },
    {
      movieName: "Bahubal",
      imageURl:"image12.jpg"
    },
    
  ]
  dis: any[] = [
    {
      movieName: "Aladdin",
      imageURl:"aladdin.jpg"
      
    },
    {
      movieName: "Avtaar",
      imageURl:"avtaar.jpg"
    },
    {
      movieName: "Cinderella",
      imageURl:"cinderella.jpg"
    },
    {
      movieName: "Mufasa",
      imageURl:"mufasa.jpg"
    },
    {
      movieName: "Peter Pan",
      imageURl:"peterpan.jpg"
    },
    {
      movieName: "Soul",
      imageURl:"soul.jpg"
    },
    {
      movieName: "Wish",
      imageURl:"wish.jpg"
    },
    {
      movieName: "Bahubal",
      imageURl:"image12.jpg"
    },
    
  ]
}