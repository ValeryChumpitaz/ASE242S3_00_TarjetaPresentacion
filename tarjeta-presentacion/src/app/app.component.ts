import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  mostrarInfo = false;
  enIngles = false; 
  modoOscuro = true;
  habilidades = ['Angular', 'HTML', 'CSS', 'JavaScript', 'TypeScript'];

  animarFondoActivo = true;
  ngOnInit() {
    this.animarFondo();
  }

  cambiarIdioma() {
    this.enIngles = !this.enIngles;
  }


toggleTema() {
  this.modoOscuro = !this.modoOscuro;
  if (this.modoOscuro) {
    document.body.style.backgroundColor = '#121212';
    document.body.style.color = '#fff';
    this.animarFondoActivo = false; // fondo fijo para modo oscuro
  } else {
    document.body.style.backgroundColor = '#f2f2f2';
    document.body.style.color = '#000';
    this.animarFondoActivo = false; // fondo fijo para modo claro
  }
}

animarFondo() {
  let hue = 0;
  const moverFondo = () => {
    if (this.animarFondoActivo) {
      hue = (hue + 0.5) % 360;
      document.body.style.background = `linear-gradient(120deg, hsl(${hue}, 20%, 15%), hsl(${(hue+60)%360}, 20%, 15%))`;
    }
    requestAnimationFrame(moverFondo);
  };
  moverFondo();
}

}
