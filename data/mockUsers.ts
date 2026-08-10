export interface User {
  id: string;
  name: string;
  age: number;
  bio: string;
  occupation: string;
  location: string;
  interests: string[];
  photos: string[];
  willMatch: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  userId: string;
  messages: Message[];
}

export const ME: User = {
  id: "me",
  name: "Alex Rivera",
  age: 26,
  bio: "Adventure seeker ✈️ | Coffee addict ☕ | Dog lover 🐾 | Looking for someone to explore the world with.",
  occupation: "UX Designer",
  location: "Bogotá, Colombia",
  interests: ["Travel", "Photography", "Coffee", "Hiking", "Music"],
  photos: ["https://picsum.photos/seed/alex/400/600"],
  willMatch: false,
};

export const USERS: User[] = [
  {
    id: "u1",
    name: "Sofía Martínez",
    age: 24,
    bio: "Bookworm 📚 | Weekend hiker | Obsessed with matcha lattes. Ask me about my bucket list 🌍",
    occupation: "Graphic Designer",
    location: "Medellín, Colombia",
    interests: ["Reading", "Hiking", "Art", "Travel"],
    photos: [
      "https://picsum.photos/seed/sofia1/400/600",
      "https://picsum.photos/seed/sofia2/400/600",
    ],
    willMatch: true,
  },
  {
    id: "u2",
    name: "Camila Torres",
    age: 27,
    bio: "Yoga instructor by day, chef by night 🍝 | I'll judge you by how you treat waiters.",
    occupation: "Yoga Instructor",
    location: "Cartagena, Colombia",
    interests: ["Yoga", "Cooking", "Wellness", "Beach"],
    photos: [
      "https://picsum.photos/seed/camila1/400/600",
      "https://picsum.photos/seed/camila2/400/600",
    ],
    willMatch: false,
  },
  {
    id: "u3",
    name: "Valentina Ríos",
    age: 25,
    bio: "Startup founder 🚀 | Dog mom x2 🐶 | Brunch is non-negotiable. Let's build something together.",
    occupation: "Entrepreneur",
    location: "Bogotá, Colombia",
    interests: ["Business", "Dogs", "Brunch", "Tech"],
    photos: [
      "https://picsum.photos/seed/val1/400/600",
      "https://picsum.photos/seed/val2/400/600",
    ],
    willMatch: true,
  },
  {
    id: "u4",
    name: "Isabella Vargas",
    age: 23,
    bio: "Med student ⚕️ | Piano player 🎹 | Astronomy nerd 🔭 | Finding balance between chaos and stars.",
    occupation: "Medical Student",
    location: "Cali, Colombia",
    interests: ["Medicine", "Music", "Astronomy", "Science"],
    photos: [
      "https://picsum.photos/seed/isa1/400/600",
      "https://picsum.photos/seed/isa2/400/600",
    ],
    willMatch: false,
  },
  {
    id: "u5",
    name: "Mariana López",
    age: 28,
    bio: "Architect with a passion for sustainable design 🌿 | Coffee snob ☕ | Weekend trail runner.",
    occupation: "Architect",
    location: "Barranquilla, Colombia",
    interests: ["Architecture", "Running", "Coffee", "Sustainability"],
    photos: [
      "https://picsum.photos/seed/mariana1/400/600",
      "https://picsum.photos/seed/mariana2/400/600",
    ],
    willMatch: true,
  },
  {
    id: "u6",
    name: "Daniela Gómez",
    age: 26,
    bio: "Freelance photographer 📷 | Always chasing golden hour | Salsa dancer on weekends 💃",
    occupation: "Photographer",
    location: "Bogotá, Colombia",
    interests: ["Photography", "Dance", "Travel", "Art"],
    photos: [
      "https://picsum.photos/seed/dani1/400/600",
      "https://picsum.photos/seed/dani2/400/600",
    ],
    willMatch: false,
  },
  {
    id: "u7",
    name: "Sara Jiménez",
    age: 29,
    bio: "Marketing strategist 📊 | Lover of jazz and rooftop bars 🍸 | Will talk about F1 all day.",
    occupation: "Marketing Manager",
    location: "Medellín, Colombia",
    interests: ["Marketing", "Jazz", "Formula 1", "Cocktails"],
    photos: [
      "https://picsum.photos/seed/sara1/400/600",
      "https://picsum.photos/seed/sara2/400/600",
    ],
    willMatch: true,
  },
  {
    id: "u8",
    name: "Laura Morales",
    age: 24,
    bio: "Environmental lawyer 🌎 | Vegan cook 🥗 | Rock climber 🧗 | Fighting for our planet one case at a time.",
    occupation: "Environmental Lawyer",
    location: "Bogotá, Colombia",
    interests: ["Environment", "Climbing", "Cooking", "Law"],
    photos: [
      "https://picsum.photos/seed/laura1/400/600",
      "https://picsum.photos/seed/laura2/400/600",
    ],
    willMatch: false,
  },
  {
    id: "u9",
    name: "Natalia Cruz",
    age: 27,
    bio: "Software engineer at a fintech 💻 | Gamer 🎮 | Bookclub member | Probably coding right now.",
    occupation: "Software Engineer",
    location: "Bogotá, Colombia",
    interests: ["Tech", "Gaming", "Reading", "Coffee"],
    photos: [
      "https://picsum.photos/seed/natalia1/400/600",
      "https://picsum.photos/seed/natalia2/400/600",
    ],
    willMatch: true,
  },
  {
    id: "u10",
    name: "Andrea Peña",
    age: 25,
    bio: "Pastry chef 🍰 | Marathon runner 🏃‍♀️ | I believe carbs give you superpowers.",
    occupation: "Pastry Chef",
    location: "Cali, Colombia",
    interests: ["Baking", "Running", "Fitness", "Food"],
    photos: [
      "https://picsum.photos/seed/andrea1/400/600",
      "https://picsum.photos/seed/andrea2/400/600",
    ],
    willMatch: false,
  },
];

export const CONVERSATIONS: Conversation[] = [
  {
    userId: "u1",
    messages: [
      { id: "m1", senderId: "u1", text: "¡Hola! Vi que también te gusta el senderismo 😊", timestamp: "10:20 AM" },
      { id: "m2", senderId: "me", text: "¡Hola Sofía! Sí, me encanta! ¿Cuál es tu ruta favorita?", timestamp: "10:22 AM" },
      { id: "m3", senderId: "u1", text: "El Parque Arví en Medellín es mágico 🌿 ¿Has ido?", timestamp: "10:25 AM" },
      { id: "m4", senderId: "me", text: "Aún no, pero está en mi lista 📋 ¡Deberíamos ir algún día!", timestamp: "10:27 AM" },
      { id: "m5", senderId: "u1", text: "Me parece una idea genial! ☺️", timestamp: "10:28 AM" },
    ],
  },
  {
    userId: "u3",
    messages: [
      { id: "m1", senderId: "me", text: "Hola Valentina! ¿En qué industria es tu startup?", timestamp: "Yesterday" },
      { id: "m2", senderId: "u3", text: "¡Hola! Es una app de bienestar mental 🧠 ¿Tú en qué trabajas?", timestamp: "Yesterday" },
      { id: "m3", senderId: "me", text: "Soy diseñador UX, podría ser interesante colaborar 👀", timestamp: "Yesterday" },
      { id: "m4", senderId: "u3", text: "Jaja qué coincidencia, justo estamos buscando un diseñador! 🚀", timestamp: "Yesterday" },
    ],
  },
  {
    userId: "u5",
    messages: [
      { id: "m1", senderId: "u5", text: "Hola! ¿También eres de Bogotá?", timestamp: "Monday" },
      { id: "m2", senderId: "me", text: "Sí! ¿Y tú vives en Barranquilla?", timestamp: "Monday" },
      { id: "m3", senderId: "u5", text: "Por ahora sí, pero viajo seguido a Bogotá por proyectos 😊", timestamp: "Monday" },
    ],
  },
  {
    userId: "u7",
    messages: [
      { id: "m1", senderId: "u7", text: "¿Crees que Verstappen ganará el campeonato de nuevo? 🏎️", timestamp: "2 days ago" },
      { id: "m2", senderId: "me", text: "Honestamente sí, el RB20 es una bestia jaja", timestamp: "2 days ago" },
      { id: "m3", senderId: "u7", text: "¡Correcto! Aunque espero que Norris le dé pelea esta temporada", timestamp: "2 days ago" },
      { id: "m4", senderId: "me", text: "¡Ya somos fans de los mismos pilotos! 🎉", timestamp: "2 days ago" },
    ],
  },
  {
    userId: "u9",
    messages: [
      { id: "m1", senderId: "u9", text: "Hola! ¿A qué juegas últimamente?", timestamp: "3 days ago" },
      { id: "m2", senderId: "me", text: "Nada en serio, solo algo de Stardew Valley 🌾 ¿Y tú?", timestamp: "3 days ago" },
      { id: "m3", senderId: "u9", text: "Omg ese juego es un vicio! Yo jugando Elden Ring en mis vacaciones 🎮", timestamp: "3 days ago" },
    ],
  },
];
