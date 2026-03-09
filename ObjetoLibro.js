const misLibros = [
  {
    titulo: "Silent Hill: The Novel",
    autor: "Sadamitsu Kugayama",
    anio: 2006,
    estado: "disponible",
    describirLibro: function() {
      console.log(`Libro: "${this.titulo}", Autor: ${this.autor}, Año: ${this.anio}, Estado: ${this.estado}.`);
    }
  },
  {
    titulo: "World of Warcraft: Arthas",
    autor: "Christie Golden",
    anio: 2009,
    estado: "prestado",
    describirLibro: function() {
      console.log(`Libro: "${this.titulo}", Autor: ${this.autor}, Año: ${this.anio}, Estado: ${this.estado}.`);
    }
  },
  {
    titulo: "The Pragmatic Programmer",
    autor: "Andrew Hunt",
    anio: 1999,
    estado: "disponible",
    describirLibro: function() {
      console.log(`Libro: "${this.titulo}", Autor: ${this.autor}, Año: ${this.anio}, Estado: ${this.estado}.`);
    }
  },
  {
    titulo: "Halo: The Fall of Reach",
    autor: "Eric Nylund",
    anio: 2001,
    estado: "disponible",
    describirLibro: function() {
      console.log(`Libro: "${this.titulo}", Autor: ${this.autor}, Año: ${this.anio}, Estado: ${this.estado}.`);
    }
  }
];

console.log("--- BIBLIOTECA ---");

for (let i = 0; i < misLibros.length; i++) {

  misLibros[i].describirLibro();
}

console.log(`------------------------------`);
console.log(`Total de libros en inventario: ${misLibros.length}`);