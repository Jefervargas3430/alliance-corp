/**
 * Organización de Alliance Corp por período.
 *
 * Al cambiar de período, actualiza `periodo` y los nombres. Para añadir un
 * área, agrega una entrada a `areasOrganizacion`.
 */

export type Persona = { nombre: string; cargo?: string };

export type AreaOrganizacion = {
  nombre: string;
  director: Persona;
  comisionados: string[];
};

export const periodo = "2026";

export const directorioGeneral: string[] = ["Geraldine Payano Huapaya", "Nicolás Núñez Molina"];

export const areasOrganizacion: AreaOrganizacion[] = [
  {
    nombre: "Eventos y Relaciones Públicas",
    director: { nombre: "Gianmarco Bustamante Pérez", cargo: "Director" },
    comisionados: [
      "Carla Jimena Mercado Vela",
      "Claudia Francesca Barrios Ascue",
      "Gerardo Javier Canales Chavez",
      "Johan Isai Pajuelo Sheen",
      "Kiara Yanilú Huamán Espinoza",
      "Luis Felipe Romo Roman",
      "Sofía Figueroa Riega",
    ],
  },
  {
    nombre: "Recursos Humanos y Gestión del Talento",
    director: { nombre: "Valeria Huari Tello", cargo: "Directora" },
    comisionados: [
      "Valentina Li Carranza",
      "Luciana Arévalo Borda",
      "Jhoan Araujo Marzano",
      "Ignacio Champi Rojas",
      "Diego Valencia Peña",
      "María Jesús Suárez Mejía",
      "Elizabeth Reyes Cordova",
    ],
  },
  {
    nombre: "Fiscalización y Defensa Legal",
    director: { nombre: "Carolain Ramos Contreras", cargo: "Directora" },
    comisionados: [
      "Denilson Mamani Huaycani",
      "Roddy Cordova",
      "Andrea Lucía Zúñiga Astete",
      "Juan Diego Uribe Chacaltana",
      "Pamela Alicia Dongo Chullo",
      "Ximena Aylin Cherre Blanco",
      "Yadhira Alejandra Mendez Oruna",
      "Gianella Villavicencio Vásquez",
      "Rashideh Ariana Yaber Aparcana",
    ],
  },
  {
    nombre: "Investigación y Redacción",
    director: { nombre: "Álvaro José Huayna Chirinos", cargo: "Director" },
    comisionados: [
      "Diego Andree Ñuñuvero Castillo",
      "Marina Araceli Landaeta Larico",
      "Sebastian Alexander Calatayud Achuy",
      "Flavio Alejandro Rengifo Zarate",
      "Jesus Fernando Vargas Huamani",
      "José Andres Sanchez Alvarado",
      "Jhoan Medalla Lacho",
      "Christopher Sammir Tovar Páez",
      "Nicolás Alejandro Gibbons",
    ],
  },
  {
    nombre: "Edición y Marketing Institucional",
    director: { nombre: "Nicole Vargas Tafur", cargo: "Directora" },
    comisionados: [
      "Paloma Alessandra de Jesús Peralta Talavera",
      "Ana Paula Panduro Toledo",
      "Kiara Mya Zamora Gomez",
      "Oscar Aldair Mantilla Izaguirre",
    ],
  },
];

export const coordinadores: string[] = [
  "Milagros Villanueva Alva",
  "Héctor Alvarado Ortiz",
  "Diego Alfonso Saco Hatchwell",
  "Juan Emilio Figueroa Reinoso",
  "Manuel Javier Vargas Castillo",
];
