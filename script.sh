# Tema: Dinosaurios 🦕

===========================================
1. Consulta selectiva (Over-fetching)
===========================================

# a) Solo el nombre de los dinosaurios
{
  dinosaurios {
    nombre
  }
}

# b) Pedimos más campos
{
  dinosaurios {
    nombre
    tipo
    longitud_metros
    periodo
  }
}

===========================================
2. Consulta anidada (Under-fetching)
===========================================

# Obtener un periodo y todos sus dinosaurios
{
  periodo(id: "2") {
    nombre
    inicio
    fin
    dinosaurios {
      nombre
      tipo
    }
  }
}

===========================================
3. Mutation – Crear dinosaurio nuevo
===========================================

mutation {
  crearDinosaurio(input: {
    nombre: "Carnotaurus"
    tipo: "Carnívoro"
    longitud_metros: 8
    periodoId: "3"
  }) {
    id
    nombre
    tipo
  }
}



{
  dinosaurio(id: "10") {
    nombre
  }
}

{
  dinosaurio(id: "10") {
    nombre
    tipo
    longitud_metros
    periodo {
      nombre
    }
  }
}

mutation {
  eliminarDinosaurio(id: "4")
}




