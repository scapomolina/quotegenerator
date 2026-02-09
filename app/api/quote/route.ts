import { NextResponse } from 'next/server';

// Lista de códigos motivacionales predefinidos
const motivationalQuotes = [
  {
    text: "El único modo de hacer un gran trabajo es amar lo que haces.",
    author: "Steve Jobs"
  },
  {
    text: "La innovación distingue a un líder de un seguidor.",
    author: "Steve Jobs"
  },
  {
    text: "No te preocupes por los fracasos, preocúpate por las oportunidades que pierdes cuando ni siquiera lo intentas.",
    author: "Jack Canfield"
  },
  {
    text: "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
    author: "Robert Collier"
  },
  {
    text: "La única forma de hacer un gran trabajo es amar lo que haces.",
    author: "Steve Jobs"
  },
  {
    text: "No esperes el momento perfecto, comienza ahora.",
    author: "Desconocido"
  },
  {
    text: "El futuro pertenece a quienes creen en la belleza de sus sueños.",
    author: "Eleanor Roosevelt"
  },
  {
    text: "La vida es lo que pasa mientras estás ocupado haciendo otros planes.",
    author: "John Lennon"
  },
  {
    text: "Cada día es una nueva oportunidad para cambiar tu vida.",
    author: "Desconocido"
  },
  {
    text: "El único límite para tus logros es tu propia imaginación.",
    author: "Desconocido"
  },
  {
    text: "No cuentes los días, haz que los días cuenten.",
    author: "Muhammad Ali"
  },
  {
    text: "El éxito no es final, el fracaso no es fatal: es el valor de continuar lo que cuenta.",
    author: "Winston Churchill"
  },
  {
    text: "Cree en ti mismo y todo será posible.",
    author: "Desconocido"
  },
  {
    text: "La mejor manera de predecir el futuro es crearlo.",
    author: "Peter Drucker"
  },
  {
    text: "No te rindas, el dolor que sientes hoy será la fuerza que sientas mañana.",
    author: "Desconocido"
  }
];

// Función para obtener una cita de una API externa
async function fetchExternalQuote(): Promise<{ text: string; author?: string } | null> {
  try {
    // Intentar obtener de una API pública de citas
    const response = await fetch('https://api.quotable.io/random?lang=es', {
      next: { revalidate: 0 }
    });
    
    if (response.ok) {
      const data = await response.json();
      return {
        text: data.content,
        author: data.author
      };
    }
  } catch (error) {
    console.error('Error fetching external quote:', error);
  }
  
  return null;
}

// Función para generar una cita con IA (simulada)
function generateAIQuote(): { text: string; author?: string } {
  const aiQuotes = [
    {
      text: "Cada línea de código que escribes es un paso hacia tu futuro.",
      author: "IA Generada"
    },
    {
      text: "La persistencia convierte los errores en aprendizaje.",
      author: "IA Generada"
    },
    {
      text: "Tu código de hoy será la solución de mañana.",
      author: "IA Generada"
    },
    {
      text: "La paciencia y la práctica crean maestría.",
      author: "IA Generada"
    },
    {
      text: "Cada desafío es una oportunidad disfrazada.",
      author: "IA Generada"
    }
  ];
  
  return aiQuotes[Math.floor(Math.random() * aiQuotes.length)];
}

export async function GET() {
  try {
    // Intentar obtener de API externa primero
    const externalQuote = await fetchExternalQuote();
    
    if (externalQuote) {
      return NextResponse.json(externalQuote);
    }
    
    // Si falla, usar una combinación de citas predefinidas y generadas por IA
    const useAI = Math.random() > 0.5;
    
    if (useAI) {
      return NextResponse.json(generateAIQuote());
    } else {
      const randomQuote = motivationalQuotes[
        Math.floor(Math.random() * motivationalQuotes.length)
      ];
      return NextResponse.json(randomQuote);
    }
  } catch (error) {
    // En caso de error, devolver una cita aleatoria de la lista predefinida
    const randomQuote = motivationalQuotes[
      Math.floor(Math.random() * motivationalQuotes.length)
    ];
    return NextResponse.json(randomQuote);
  }
}
