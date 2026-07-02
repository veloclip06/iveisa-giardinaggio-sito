// AGGIUNGERE UN SERVIZIO = aggiungere un oggetto a questo array.
// icon: nome file (senza estensione) in /icons — creare l'icona corrispondente.
// badge: opzionale, es. "Novità". visible: false = pronto ma non pubblicato.
import type { Service } from "./types";

export const services: Service[] = [
  { id: "taglio-erba", title: "Taglio erba e prati", description: "Tagli regolari o di ripristino, con bordi rifiniti e prato lasciato pulito. Anche per prati trascurati da tempo.", icon: "taglio-erba", visible: true },
  { id: "siepi", title: "Siepi", description: "Tosatura e riquadratura di siepi di ogni dimensione, con raccolta completa del materiale.", icon: "siepi", visible: true },
  { id: "potatura", title: "Potatura", description: "Potature di alberi da frutto, ornamentali e arbusti, nel periodo giusto per ogni pianta.", icon: "potatura", visible: true },
  { id: "piantumazione", title: "Piantumazione", description: "Messa a dimora di piante, siepi e alberi, con preparazione del terreno e consigli su cosa attecchisce bene in zona.", icon: "piantumazione", visible: true },
  { id: "pulizia-aree-verdi", title: "Pulizia aree verdi", description: "Rimessa in ordine di giardini e terreni trascurati: sfalcio, decespugliamento, rimozione di rovi e infestanti.", icon: "pulizia-aree-verdi", visible: true },
  { id: "smaltimento", title: "Smaltimento sfalci a norma", description: "Portiamo via tutto noi e lo smaltiamo secondo le regole. Il giardino resta pulito, e tu non devi pensare a niente.", icon: "smaltimento", visible: true },
];