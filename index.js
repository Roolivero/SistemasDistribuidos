const { ApolloServer, gql } = require('apollo-server');

// Datos en memoria
let periodos = [
  { id: '1', nombre: 'Triásico', inicio: -251, fin: -201 },
  { id: '2', nombre: 'Jurásico', inicio: -201, fin: -145 },
  { id: '3', nombre: 'Cretácico', inicio: -145, fin: -66 }
];

let dinosaurios = [
  // Triásico
  { id: '1', nombre: 'Plateosaurus', tipo: 'Herbívoro', longitud_metros: 10, periodoId: '1' },
  { id: '2', nombre: 'Coelophysis', tipo: 'Carnívoro', longitud_metros: 3, periodoId: '1' },
  { id: '3', nombre: 'Eoraptor', tipo: 'Omnívoro', longitud_metros: 1, periodoId: '1' },

  // Jurásico
  { id: '4', nombre: 'Stegosaurus', tipo: 'Herbívoro', longitud_metros: 7, periodoId: '2' },
  { id: '5', nombre: 'Allosaurus', tipo: 'Carnívoro', longitud_metros: 12, periodoId: '2' },
  { id: '6', nombre: 'Brachiosaurus', tipo: 'Herbívoro', longitud_metros: 25, periodoId: '2' },

  // Cretácico
  { id: '7', nombre: 'Tyrannosaurus Rex', tipo: 'Carnívoro', longitud_metros: 12, periodoId: '3' },
  { id: '8', nombre: 'Triceratops', tipo: 'Herbívoro', longitud_metros: 9, periodoId: '3' },
  { id: '9', nombre: 'Velociraptor', tipo: 'Carnívoro', longitud_metros: 2, periodoId: '3' }
];

// Schema GraphQL
const typeDefs = gql`
  type Periodo {
    id: ID!
    nombre: String!
    inicio: Int!
    fin: Int!
    dinosaurios: [Dinosaurio!]!
  }

  type Dinosaurio {
    id: ID!
    nombre: String!
    tipo: String!
    longitud_metros: Int
    periodo: Periodo!
  }

  input DinosaurioInput {
    nombre: String!
    tipo: String!
    longitud_metros: Int
    periodoId: ID!
  }

  input PeriodoInput {
    nombre: String!
    inicio: Int!
    fin: Int!
  }

  type Query {
    dinosaurios: [Dinosaurio!]!
    dinosaurio(id: ID!): Dinosaurio
    periodos: [Periodo!]!
    periodo(id: ID!): Periodo
  }

  type Mutation {
    crearDinosaurio(input: DinosaurioInput!): Dinosaurio!
    crearPeriodo(input: PeriodoInput!): Periodo!
    eliminarDinosaurio(id: ID!): Boolean!
  }
`;

// Resolvers
const resolvers = {
  Query: {
    dinosaurios: () => dinosaurios,
    dinosaurio: (_, { id }) => dinosaurios.find(d => d.id === id),
    periodos: () => periodos,
    periodo: (_, { id }) => periodos.find(p => p.id === id)
  },
  Mutation: {
    crearPeriodo: (_, { input }) => {
      const nuevo = { id: `${periodos.length + 1}`, ...input };
      periodos.push(nuevo);
      return nuevo;
    },
    crearDinosaurio: (_, { input }) => {
      const nuevo = { id: `${dinosaurios.length + 1}`, ...input };
      dinosaurios.push(nuevo);
      return nuevo;
    },
    eliminarDinosaurio: (_, { id }) => {
      const index = dinosaurios.findIndex(d => d.id === id);
      if (index !== -1) {
        dinosaurios.splice(index, 1);
        return true;
      }
      return false;
    }
  },
  Dinosaurio: {
    periodo: (dino) => periodos.find(p => p.id === dino.periodoId)
  },
  Periodo: {
    dinosaurios: (p) => dinosaurios.filter(d => d.periodoId === p.id)
  }
};

// Servidor
const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`🚀 Servidor listo en ${url}`);
});
