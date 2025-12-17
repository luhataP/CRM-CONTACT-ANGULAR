export interface Category {
  id: string;           // UUID ou identifiant unique
  name: string;         // Nom de la catégorie (ex: "Client", "Partenaire")
  color: string;        // Code couleur hexadécimal (ex: "#FF5733")
  createdAt: string;    // Date ISO de création
}