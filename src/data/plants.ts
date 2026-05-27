export interface Plant {
  id: string;
  name: string;
  botanicalName: string;
  type: 'Ferns' | 'Trees' | 'Perennials' | 'Aquatic';
  season: 'Spring' | 'Summer' | 'Autumn' | 'Winter';
  light: 'Full Sun' | 'Partial Shade' | 'Deep Shade';
  imageUrl: string;
}

export const plantsData: Plant[] = [
  {
    id: "p1",
    name: "Maidenhair Fern",
    botanicalName: "Adiantum aethiopicum",
    type: "Ferns",
    season: "Spring",
    light: "Deep Shade",
    imageUrl: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p2",
    name: "Japanese Maple",
    botanicalName: "Acer palmatum",
    type: "Trees",
    season: "Autumn",
    light: "Partial Shade",
    imageUrl: "https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p3",
    name: "Sacred Lotus",
    botanicalName: "Nelumbo nucifera",
    type: "Aquatic",
    season: "Summer",
    light: "Full Sun",
    imageUrl: "https://images.pexels.com/photos/1031535/pexels-photo-1031535.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p4",
    name: "Blue Jacaranda",
    botanicalName: "Jacaranda mimosifolia",
    type: "Trees",
    season: "Spring",
    light: "Full Sun",
    imageUrl: "https://images.pexels.com/photos/1035040/pexels-photo-1035040.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p5",
    name: "Ghost Fern",
    botanicalName: "Athyrium niponicum",
    type: "Ferns",
    season: "Summer",
    light: "Partial Shade",
    imageUrl: "https://images.pexels.com/photos/255379/pexels-photo-255379.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p6",
    name: "Hellebore",
    botanicalName: "Helleborus",
    type: "Perennials",
    season: "Winter",
    light: "Partial Shade",
    imageUrl: "https://images.pexels.com/photos/1090941/pexels-photo-1090941.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p7",
    name: "Water Lily",
    botanicalName: "Nymphaeaceae",
    type: "Aquatic",
    season: "Summer",
    light: "Full Sun",
    imageUrl: "https://images.pexels.com/photos/860477/pexels-photo-860477.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p8",
    name: "Silver Birch",
    botanicalName: "Betula pendula",
    type: "Trees",
    season: "Winter",
    light: "Full Sun",
    imageUrl: "https://images.pexels.com/photos/289568/pexels-photo-289568.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p9",
    name: "Echinacea",
    botanicalName: "Echinacea purpurea",
    type: "Perennials",
    season: "Autumn",
    light: "Full Sun",
    imageUrl: "https://images.pexels.com/photos/874158/pexels-photo-874158.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p10",
    name: "Ostrich Fern",
    botanicalName: "Matteuccia struthiopteris",
    type: "Ferns",
    season: "Spring",
    light: "Deep Shade",
    imageUrl: "https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p11",
    name: "Giant Amazon Water Lily",
    botanicalName: "Victoria amazonica",
    type: "Aquatic",
    season: "Summer",
    light: "Full Sun",
    imageUrl: "https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: "p12",
    name: "Bleeding Heart",
    botanicalName: "Lamprocapnos spectabilis",
    type: "Perennials",
    season: "Spring",
    light: "Partial Shade",
    imageUrl: "https://images.pexels.com/photos/736230/pexels-photo-736230.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];
