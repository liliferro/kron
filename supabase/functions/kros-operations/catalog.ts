// Catálogo transcrito de los siete documentos entregados por el cliente.
export type CatalogEntry={name?:string;nameEn:string;source:string;groups:{name:string;nameEn:string;items:{es:string;en:string}[]}[];notes:string[];requiresPhoto?:boolean};
export type CatalogState={catalog?:Record<string,CatalogEntry>};
export const CATALOG:Record<string,CatalogEntry> = {
  "Regular": {
    "nameEn": "Standard cleaning",
    "source": "Standard Cleaning.pdf",
    "groups": [
      {
        "name": "Habitaciones y áreas comunes",
        "nameEn": "Bedrooms and common areas",
        "items": [
          {
            "es": "Retirar objetos del piso",
            "en": "Remove loose objects from floors"
          },
          {
            "es": "Quitar polvo de muebles y marcos",
            "en": "Dust furniture and picture frames"
          },
          {
            "es": "Limpiar ventanas por dentro y alféizares",
            "en": "Clean interior windows and sills"
          },
          {
            "es": "Tender camas con sábanas limpias disponibles",
            "en": "Make beds with clean sheets provided"
          },
          {
            "es": "Retirar telarañas",
            "en": "Remove cobwebs"
          },
          {
            "es": "Aspirar y trapear; aplicar eliminador de olor en alfombras",
            "en": "Vacuum and mop; apply carpet odor eliminator and vacuum"
          }
        ]
      },
      {
        "name": "Baños",
        "nameEn": "Bathrooms",
        "items": [
          {
            "es": "Retirar objetos del piso",
            "en": "Remove objects from floor"
          },
          {
            "es": "Lavar y desinfectar ducha y bañera",
            "en": "Wash and disinfect shower and bathtub"
          },
          {
            "es": "Limpiar y desinfectar lavabo y encimeras",
            "en": "Clean and disinfect sink and countertops"
          },
          {
            "es": "Limpiar y desinfectar inodoro por dentro y fuera",
            "en": "Clean and disinfect toilet inside and out"
          },
          {
            "es": "Limpiar lámparas y gabinetes por fuera",
            "en": "Clean light fixtures and exterior cabinets"
          },
          {
            "es": "Retirar telarañas, aspirar y trapear",
            "en": "Remove cobwebs, vacuum and mop"
          },
          {
            "es": "Limpiar ventanas por dentro",
            "en": "Clean interior windows"
          },
          {
            "es": "Retirar basura",
            "en": "Take out garbage"
          }
        ]
      },
      {
        "name": "Cocina",
        "nameEn": "Kitchen",
        "items": [
          {
            "es": "Limpiar gabinetes y encimeras",
            "en": "Clean cabinets and counters"
          },
          {
            "es": "Limpiar electrodomésticos por fuera",
            "en": "Clean appliance exteriors"
          },
          {
            "es": "Quitar polvo y limpiar muebles y lámparas",
            "en": "Dust and wipe furniture and light fixtures"
          },
          {
            "es": "Limpiar ventanas interiores y alféizares",
            "en": "Clean interior windows and sills"
          },
          {
            "es": "Limpiar microondas por dentro y fuera",
            "en": "Clean microwave inside and out"
          },
          {
            "es": "Limpiar estufa",
            "en": "Clean stove"
          },
          {
            "es": "Retirar telarañas; aspirar y trapear",
            "en": "Remove cobwebs; vacuum and mop"
          },
          {
            "es": "Retirar basura y limpiar bote",
            "en": "Take out garbage and clean bin"
          }
        ]
      }
    ],
    "notes": []
  },
  "Profunda": {
    "nameEn": "Deep cleaning",
    "source": "Deep clean.pdf",
    "groups": [
      {
        "name": "Habitaciones y áreas comunes",
        "nameEn": "Bedrooms and common areas",
        "items": [
          {
            "es": "Retirar objetos del piso",
            "en": "Remove loose objects from floors"
          },
          {
            "es": "Quitar polvo y limpiar muebles",
            "en": "Dust and wipe furniture"
          },
          {
            "es": "Limpiar lámparas y rejillas de aire acondicionado",
            "en": "Dust and clean light fixtures and A/C vents"
          },
          {
            "es": "Limpiar interruptores",
            "en": "Clean light switches"
          },
          {
            "es": "Limpiar ventanas por dentro, persianas y alféizares",
            "en": "Clean interior windows, blinds and sills"
          },
          {
            "es": "Quitar polvo de marcos y ventiladores de techo",
            "en": "Dust picture frames and ceiling fans"
          },
          {
            "es": "Quitar polvo en altura y retirar telarañas",
            "en": "Dust high places and remove cobwebs"
          },
          {
            "es": "Limpiar zócalos, puertas y molduras",
            "en": "Clean baseboards, doors and trim"
          },
          {
            "es": "Limpiar manchas de paredes con esponja adecuada",
            "en": "Spot-clean walls with magic sponge"
          },
          {
            "es": "Tender camas; cambiar sábanas si el cliente deja las limpias",
            "en": "Make beds; change sheets if clean ones are provided"
          },
          {
            "es": "Aspirar y sacudir sofá",
            "en": "Vacuum and shake couch"
          },
          {
            "es": "Aspirar y trapear; eliminar olor y aspirar alfombras",
            "en": "Vacuum and mop; apply carpet odor eliminator and vacuum"
          }
        ]
      },
      {
        "name": "Baños",
        "nameEn": "Bathrooms",
        "items": [
          {
            "es": "Retirar objetos del piso",
            "en": "Remove items from floor"
          },
          {
            "es": "Desinfectar ducha y bañera; retirar manchas y moho",
            "en": "Disinfect shower and bathtub; remove stains and mildew"
          },
          {
            "es": "Limpiar y desinfectar lavabo y encimeras",
            "en": "Clean and disinfect sink and countertops"
          },
          {
            "es": "Limpiar y desinfectar inodoro por dentro y fuera",
            "en": "Clean and disinfect toilet inside and out"
          },
          {
            "es": "Limpiar lámparas y gabinetes por fuera",
            "en": "Clean light fixtures and exterior cabinets"
          },
          {
            "es": "Quitar polvo en altura y retirar telarañas",
            "en": "Dust high places and remove cobwebs"
          },
          {
            "es": "Limpiar espejos",
            "en": "Clean mirrors"
          },
          {
            "es": "Limpiar zócalos, puertas y molduras",
            "en": "Clean baseboards, doors and trim"
          },
          {
            "es": "Quitar polvo y limpiar muebles y superficies",
            "en": "Dust and wipe furniture and surfaces"
          },
          {
            "es": "Aspirar y trapear; retirar basura",
            "en": "Vacuum and mop; take out trash"
          }
        ]
      },
      {
        "name": "Cocina",
        "nameEn": "Kitchen",
        "items": [
          {
            "es": "Limpiar lámparas, rejillas de A/C y polvo en altura",
            "en": "Clean light fixtures, A/C vents and high dust"
          },
          {
            "es": "Quitar telarañas y limpiar muebles",
            "en": "Remove cobwebs and wipe furniture"
          },
          {
            "es": "Limpiar gabinetes por fuera y encimeras",
            "en": "Clean exterior cabinets and counters"
          },
          {
            "es": "Limpiar electrodomésticos por fuera",
            "en": "Clean appliance exteriors"
          },
          {
            "es": "Limpiar refrigerador y horno por dentro y fuera",
            "en": "Clean refrigerator and oven inside and out"
          },
          {
            "es": "Limpiar estufa, campana y microondas por dentro y fuera",
            "en": "Clean stove, hood and microwave inside and out"
          },
          {
            "es": "Limpiar manchas de paredes y salpicadero",
            "en": "Spot-clean walls and backsplash"
          },
          {
            "es": "Limpiar zócalos, puertas y molduras",
            "en": "Clean baseboards, doors and trim"
          },
          {
            "es": "Limpiar, desinfectar y pulir fregadero",
            "en": "Clean, disinfect and polish sink"
          },
          {
            "es": "Limpiar ventanas interiores, persianas y alféizares",
            "en": "Clean interior windows, blinds and sills"
          },
          {
            "es": "Aspirar y trapear; retirar basura y limpiar bote",
            "en": "Vacuum and mop; take out trash and clean garbage can"
          },
          {
            "es": "Cargar platos en lavavajillas",
            "en": "Load dishes in dishwasher"
          }
        ]
      }
    ],
    "notes": []
  },
  "Mudanza": {
    "nameEn": "Move-in / move-out cleaning",
    "source": "Move out Cleaning.pdf",
    "groups": [
      {
        "name": "Habitaciones y áreas comunes",
        "nameEn": "Bedrooms and common areas",
        "items": [
          {
            "es": "Quitar polvo en altura y retirar telarañas",
            "en": "Dust high places and remove cobwebs"
          },
          {
            "es": "Limpiar lámparas y ventiladores de techo",
            "en": "Dust light fixtures and ceiling fans"
          },
          {
            "es": "Limpiar interruptores, manijas y puntos de contacto",
            "en": "Clean switches, handles and high-touch surfaces"
          },
          {
            "es": "Limpiar ventanas por dentro, persianas y alféizares",
            "en": "Clean interior windows, blinds and sills"
          },
          {
            "es": "Aspirar y trapear; eliminar olor y aspirar alfombras",
            "en": "Vacuum and mop; apply carpet odor eliminator and vacuum"
          }
        ]
      },
      {
        "name": "Baños",
        "nameEn": "Bathrooms",
        "items": [
          {
            "es": "Desinfectar ducha y bañera; retirar manchas y moho",
            "en": "Disinfect shower and bathtub; remove stains and mildew"
          },
          {
            "es": "Limpiar y desinfectar lavabo y encimeras",
            "en": "Clean and disinfect sink and countertops"
          },
          {
            "es": "Limpiar y desinfectar inodoro por dentro y fuera",
            "en": "Clean and disinfect toilet inside and out"
          },
          {
            "es": "Limpiar lámparas y gabinetes por dentro y fuera",
            "en": "Clean light fixtures and cabinets inside and out"
          },
          {
            "es": "Quitar polvo en altura y retirar telarañas",
            "en": "Dust high places and remove cobwebs"
          },
          {
            "es": "Limpiar espejos",
            "en": "Clean mirrors"
          },
          {
            "es": "Limpiar ventanas por dentro, persianas y alféizares",
            "en": "Clean interior windows, blinds and sills"
          },
          {
            "es": "Aspirar y trapear",
            "en": "Vacuum and mop"
          }
        ]
      },
      {
        "name": "Cocina",
        "nameEn": "Kitchen",
        "items": [
          {
            "es": "Limpiar lámparas, rejillas de A/C y polvo en altura",
            "en": "Clean light fixtures, A/C vents and high dust"
          },
          {
            "es": "Quitar polvo en altura y retirar telarañas",
            "en": "Dust high places and remove cobwebs"
          },
          {
            "es": "Limpiar gabinetes por dentro y fuera",
            "en": "Clean cabinets inside and out"
          },
          {
            "es": "Limpiar encimeras y superficies horizontales",
            "en": "Clean counters and horizontal surfaces"
          },
          {
            "es": "Limpiar refrigerador y horno por dentro y fuera",
            "en": "Clean refrigerator and oven inside and out"
          },
          {
            "es": "Limpiar estufa y campana",
            "en": "Clean stove and hood"
          },
          {
            "es": "Limpiar microondas y lavavajillas por dentro y fuera",
            "en": "Clean microwave and dishwasher inside and out"
          },
          {
            "es": "Limpiar manchas de paredes y salpicadero",
            "en": "Spot-clean walls and backsplash"
          },
          {
            "es": "Limpiar, desinfectar y pulir fregadero",
            "en": "Clean, disinfect and polish sink"
          },
          {
            "es": "Limpiar ventanas por dentro, persianas y alféizares",
            "en": "Clean interior windows, blinds and sills"
          },
          {
            "es": "Aspirar y trapear",
            "en": "Vacuum and mop"
          }
        ]
      }
    ],
    "notes": []
  },
  "Postconstrucción": {
    "nameEn": "Post-construction cleaning",
    "source": "Post construction cleaning - Documentos de Google.pdf",
    "groups": [
      {
        "name": "Limpieza de obra",
        "nameEn": "Post-construction scope",
        "items": [
          {
            "es": "Retirar polvo y manchas de ventanas y vidrio",
            "en": "Remove dust and stains from windows and glass"
          },
          {
            "es": "Aspirar y lavar pisos a profundidad",
            "en": "Deep vacuum and scrub floors"
          },
          {
            "es": "Desinfectar superficies de alimentos e higiene",
            "en": "Disinfect food-contact and high-hygiene surfaces"
          },
          {
            "es": "Retirar manchas pequeñas de pintura con métodos adecuados",
            "en": "Remove minor paint stains with appropriate methods"
          },
          {
            "es": "Limpiar a fondo muebles, lámparas y gabinetes",
            "en": "Thoroughly clean furniture, lamps and cabinets"
          },
          {
            "es": "Realizar aspirado final",
            "en": "Perform final vacuuming"
          },
          {
            "es": "Evaluar pulido cuando corresponda",
            "en": "Assess polishing or buffing when applicable"
          },
          {
            "es": "Limpiar baños a profundidad",
            "en": "Deep clean bathrooms"
          },
          {
            "es": "Limpiar electrodomésticos de cocina por dentro y fuera",
            "en": "Clean kitchen appliances inside and out"
          }
        ]
      }
    ],
    "notes": [
      "US$50 por hora por persona. Normalmente trabajan dos personas. Incluye productos y herramientas.",
      "Solo pequeñas manchas de pintura: los pintores deben dejar la menor cantidad posible. Pulido sujeto al caso."
    ]
  },
  "Airbnb": {
    "nameEn": "Airbnb standard cleaning",
    "source": "Standard cleaning Airbnb - Documentos de Google.pdf",
    "groups": [
      {
        "name": "Habitaciones y áreas comunes",
        "nameEn": "Bedrooms and common areas",
        "items": [
          {
            "es": "Retirar objetos del piso",
            "en": "Remove loose objects from floors"
          },
          {
            "es": "Limpiar y pulir muebles de madera; limpiar cajones",
            "en": "Clean and polish wood furniture; clean drawers"
          },
          {
            "es": "Limpiar lámparas, ventiladores y marcos",
            "en": "Clean lights, fans and picture frames"
          },
          {
            "es": "Doblar sábanas y edredones de armarios",
            "en": "Fold closet sheets and comforters"
          },
          {
            "es": "Limpiar ventanas por dentro y alféizares",
            "en": "Clean interior windows and sills"
          },
          {
            "es": "Limpiar debajo de camas",
            "en": "Clean under beds"
          },
          {
            "es": "Tender camas",
            "en": "Make beds"
          },
          {
            "es": "Retirar telarañas",
            "en": "Remove cobwebs"
          },
          {
            "es": "Aspirar y trapear",
            "en": "Vacuum and mop"
          }
        ]
      },
      {
        "name": "Baños",
        "nameEn": "Bathrooms",
        "items": [
          {
            "es": "Retirar objetos del piso",
            "en": "Remove loose objects from floors"
          },
          {
            "es": "Lavar y desinfectar ducha y bañera",
            "en": "Wash and disinfect shower and bathtub"
          },
          {
            "es": "Limpiar espejos",
            "en": "Clean mirrors"
          },
          {
            "es": "Desinfectar lavabo y retirar cabellos del desagüe",
            "en": "Disinfect sink and remove hair from drain"
          },
          {
            "es": "Desinfectar encimeras e inodoro por dentro y fuera",
            "en": "Disinfect counters and toilet inside and out"
          },
          {
            "es": "Limpiar lámparas y gabinetes por dentro y fuera",
            "en": "Clean fixtures and cabinets inside and out"
          },
          {
            "es": "Retirar telarañas, aspirar y trapear",
            "en": "Remove cobwebs, vacuum and mop"
          }
        ]
      },
      {
        "name": "Sala y comedor",
        "nameEn": "Living and dining rooms",
        "items": [
          {
            "es": "Quitar polvo y pulir muebles",
            "en": "Dust and polish furniture"
          },
          {
            "es": "Retirar telarañas",
            "en": "Remove cobwebs"
          },
          {
            "es": "Retirar objetos del piso",
            "en": "Remove loose objects from floors"
          },
          {
            "es": "Limpiar ventanas, espejos y ventiladores",
            "en": "Clean windows, mirrors and fans"
          },
          {
            "es": "Aspirar y trapear",
            "en": "Vacuum and mop"
          }
        ]
      },
      {
        "name": "Cocina",
        "nameEn": "Kitchen",
        "items": [
          {
            "es": "Limpiar gabinetes por fuera; retirar restos y migas por dentro",
            "en": "Clean cabinet exteriors; remove food and crumbs inside"
          },
          {
            "es": "Organizar utensilios, platos, vasos y tazas",
            "en": "Organize utensils, plates, glasses and cups"
          },
          {
            "es": "Limpiar refrigerador, horno, microondas y lavavajillas por dentro y fuera",
            "en": "Clean fridge, oven, microwave and dishwasher inside and out"
          },
          {
            "es": "Limpiar estufa, campana, cafetera y otros utensilios",
            "en": "Clean stove, hood, coffee maker and other utensils"
          },
          {
            "es": "Pulir fregadero; limpiar ventanas y encimeras",
            "en": "Polish sink; clean windows and counters"
          },
          {
            "es": "Limpiar botes de basura",
            "en": "Clean trash cans"
          }
        ]
      },
      {
        "name": "Preparación para huéspedes",
        "nameEn": "Guest readiness",
        "items": [
          {
            "es": "Reponer shampoo, acondicionador, gel y jabones",
            "en": "Refill shampoo, conditioner, body wash and soaps"
          },
          {
            "es": "Reponer suministros disponibles",
            "en": "Replenish available supplies"
          },
          {
            "es": "Lavar sábanas y toallas; reportar manchas persistentes",
            "en": "Wash sheets and towels; report persistent stains"
          },
          {
            "es": "Reportar focos, aparatos, muebles y mantenimiento pendiente",
            "en": "Report bulbs, appliances, furniture and maintenance issues"
          },
          {
            "es": "Mantener orden de armarios",
            "en": "Maintain closet organization"
          },
          {
            "es": "Limpiar terrazas y muebles exteriores",
            "en": "Clean terraces and outdoor furniture"
          }
        ]
      }
    ],
    "notes": [
      "Parrilla exterior: adicional de US$30.",
      "El cliente proporciona detergente y productos adecuados para tratar manchas. Si no salen, se notifican para tratamiento profesional o reemplazo; no se garantiza su eliminación."
    ]
  },
  "Airbnb profunda": {
    "nameEn": "Airbnb deep cleaning",
    "source": "Deep Clean - Documentos de Google.pdf",
    "groups": [
      {
        "name": "Habitaciones y áreas comunes",
        "nameEn": "Bedrooms and common areas",
        "items": [
          {
            "es": "Quitar polvo y limpiar muebles",
            "en": "Dust and wipe furniture"
          },
          {
            "es": "Limpiar lámparas y rejillas de aire acondicionado",
            "en": "Dust and clean light fixtures and A/C vents"
          },
          {
            "es": "Limpiar interruptores",
            "en": "Clean light switches"
          },
          {
            "es": "Limpiar ventanas por dentro, persianas y alféizares",
            "en": "Clean interior windows, blinds and sills"
          },
          {
            "es": "Quitar polvo de marcos y ventiladores de techo",
            "en": "Dust picture frames and ceiling fans"
          },
          {
            "es": "Quitar polvo en altura y retirar telarañas",
            "en": "Dust high places and remove cobwebs"
          },
          {
            "es": "Limpiar zócalos, puertas y molduras",
            "en": "Clean baseboards, doors and trim"
          },
          {
            "es": "Limpiar manchas de paredes con esponja adecuada",
            "en": "Spot-clean walls with magic sponge"
          },
          {
            "es": "Tender camas",
            "en": "Make beds"
          },
          {
            "es": "Aspirar y sacudir sofá",
            "en": "Vacuum and shake couch"
          },
          {
            "es": "Aspirar y trapear; eliminar olor y aspirar alfombras",
            "en": "Vacuum and mop; apply carpet odor eliminator and vacuum"
          }
        ]
      },
      {
        "name": "Baños",
        "nameEn": "Bathrooms",
        "items": [
          {
            "es": "Desinfectar ducha y bañera; retirar manchas y moho",
            "en": "Disinfect shower and bathtub; remove stains and mildew"
          },
          {
            "es": "Limpiar y desinfectar lavabo y encimeras",
            "en": "Clean and disinfect sink and countertops"
          },
          {
            "es": "Limpiar y desinfectar inodoro por dentro y fuera",
            "en": "Clean and disinfect toilet inside and out"
          },
          {
            "es": "Limpiar lámparas y gabinetes por fuera",
            "en": "Clean light fixtures and exterior cabinets"
          },
          {
            "es": "Quitar polvo en altura y retirar telarañas",
            "en": "Dust high places and remove cobwebs"
          },
          {
            "es": "Limpiar espejos",
            "en": "Clean mirrors"
          },
          {
            "es": "Limpiar zócalos, puertas y molduras",
            "en": "Clean baseboards, doors and trim"
          },
          {
            "es": "Quitar polvo y limpiar muebles y superficies",
            "en": "Dust and wipe furniture and surfaces"
          },
          {
            "es": "Aspirar y trapear; retirar basura",
            "en": "Vacuum and mop; take out trash"
          },
          {
            "es": "Lavar o reemplazar cortina de ducha",
            "en": "Wash or replace shower curtain"
          },
          {
            "es": "Limpiar botes de basura",
            "en": "Clean garbage cans"
          }
        ]
      },
      {
        "name": "Cocina",
        "nameEn": "Kitchen",
        "items": [
          {
            "es": "Limpiar lámparas, rejillas de A/C y polvo en altura",
            "en": "Clean light fixtures, A/C vents and high dust"
          },
          {
            "es": "Quitar telarañas y limpiar muebles",
            "en": "Remove cobwebs and wipe furniture"
          },
          {
            "es": "Limpiar gabinetes por fuera y encimeras",
            "en": "Clean exterior cabinets and counters"
          },
          {
            "es": "Limpiar electrodomésticos por fuera",
            "en": "Clean appliance exteriors"
          },
          {
            "es": "Limpiar refrigerador y horno por dentro y fuera",
            "en": "Clean refrigerator and oven inside and out"
          },
          {
            "es": "Limpiar estufa, campana y microondas por dentro y fuera",
            "en": "Clean stove, hood and microwave inside and out"
          },
          {
            "es": "Limpiar manchas de paredes y salpicadero",
            "en": "Spot-clean walls and backsplash"
          },
          {
            "es": "Limpiar zócalos, puertas y molduras",
            "en": "Clean baseboards, doors and trim"
          },
          {
            "es": "Limpiar, desinfectar y pulir fregadero",
            "en": "Clean, disinfect and polish sink"
          },
          {
            "es": "Limpiar ventanas interiores, persianas y alféizares",
            "en": "Clean interior windows, blinds and sills"

          }
        ]
      },
      {
        "name": "Ropa de cama y exteriores",
        "nameEn": "Linens and outdoors",
        "items": [
          {
            "es": "Revisar toda la ropa de cama; lavar y cambiar edredones, mantas, fundas y sábanas",
            "en": "Inspect all bedding; wash and change bedspreads, blankets, pillowcases and sheets"
          },
          {
            "es": "Lavar fundas de muebles exteriores y limpiar parrilla",
            "en": "Wash outdoor furniture covers and clean grill"
          }
        ]
      }
    ],
    "notes": [
      "La parrilla está incluida en el alcance de esta limpieza profunda."
    ]
  },
  "Touch-up": {
    "nameEn": "Touch-up",
    "source": "Alcance provisional: no se adjuntó documento específico",
    "groups": [
      {
        "name": "Repaso",
        "nameEn": "Touch-up",
        "items": [
          {
            "es": "Polvo superficial",
            "en": "Surface dust"
          },
          {
            "es": "Baños",
            "en": "Bathrooms"
          },
          {
            "es": "Pisos",
            "en": "Floors"
          },
          {
            "es": "Revisión final",
            "en": "Final inspection"
          }
        ]
      }
    ],
    "notes": [
      "Alcance por confirmar con el cliente antes de ofrecerlo."
    ]
  }
};
export const CATALOG_CHECKS:Record<string,string[]>=Object.fromEntries(Object.entries(CATALOG).map(([type,entry])=>[type,entry.groups.flatMap(group=>group.items.map(item=>group.name+' · '+item.es))]));
export const isAirbnb=(type:string)=>type==='Airbnb'||type==='Airbnb profunda';
export const PRE_SERVICE={es:[
'Libera pisos y superficies de zapatos y ropa. Deja disponible el lavavajillas; el servicio incluye cargarlo. Lavar platos, ollas y sartenes tiene un adicional de US$30.',
'Productos y herramientas incluidos. El cliente proporciona las bolsas de basura.',
'Informa con anticipación alergias, cuidados especiales y productos preferidos; proporciona el producto específico si lo requieres.',
'Mantén a las mascotas protegidas del ruido de la aspiradora y supervisa a niños pequeños durante el servicio.',
'Los residuos biológicos no forman parte del alcance estándar: vómito, heces, sangre, semen, preservativos o jeringas usados, desechos de mascotas y comida podrida. Cualquier atención especial requiere evaluación previa y cargo adicional; no se incluye automáticamente.'
],en:[
'Clear shoes and clothes from floors and surfaces. Leave the dishwasher available; loading it is included. Washing dishes, pots and pans costs an additional US$30.',
'Supplies and tools are included. The customer provides garbage bags.',
'Tell us in advance about allergies, special care or preferred products; supply any specific product you require.',
'Keep pets safe from vacuum noise and supervise small children during service.',
'Biohazard waste is outside the standard scope: vomit, feces, blood, semen, used condoms or syringes, animal waste and rotten food. Any special handling requires prior assessment and an additional charge; it is not automatically included.'
]};

// Workspace overrides keep the original catalog available until the administrator edits it.
export function getCatalog(s:CatalogState){return {...CATALOG,...s.catalog};}
export function catalogTypes(s:CatalogState){return Object.keys(getCatalog(s));}
export function catalogEntry(s:CatalogState,type:string){const catalog=getCatalog(s);return Object.hasOwn(catalog,type)?catalog[type]:undefined;}
export function catalogLabel(s:CatalogState,type:string,language='es'){const c=catalogEntry(s,type);return (language==='en'?c?.nameEn:undefined)||c?.name||(type==='Airbnb'?'Airbnb estándar':type);}
export function catalogChecks(s:CatalogState,type:string){return catalogEntry(s,type)?.groups.flatMap(g=>g.items.map(i=>g.name+' · '+i.es))??[];}
export function catalogPhoto(s:CatalogState,type:string){return catalogEntry(s,type)?.requiresPhoto??isAirbnb(type);}
