// Unit Data Store
const units = {
    "penthouse-a": {
        id: "penthouse-a",
        name: "Penthouse A",
        floor: "88th Floor",
        type: "Duplex",
        price: "$12.5M",
        area: "4,500",
        beds: 4,
        baths: 4.5,
        status: "Available",
        description: "The crown jewel of Real Palace. A sprawling duplex residence commanding the entire 88th floor with 360-degree views of the city skyline. Features a private internal elevator, double-height living room, and a wraparound terrace.",
        images: [
            "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop"
        ],
        features: ["Private Elevator", "Wraparound Terrace", "Double Height Ceilings", "Chef's Kitchen"]
    },
    "sky-villa": {
        id: "sky-villa",
        name: "Sky Villa",
        floor: "54th Floor",
        type: "Triplex",
        price: "$8.9M",
        area: "3,200",
        beds: 3,
        baths: 3.5,
        status: "Available",
        description: "A sanctuary in the clouds. This triplex offers vertical living at its finest, separating entertainment spaces from private quarters. Includes a private sky garden and library.",
        images: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2600&auto=format&fit=crop"
        ],
        features: ["Sky Garden", "Library", "Service Entrance", "Smart Home System"]
    },
    "garden-loft": {
        id: "garden-loft",
        name: "Garden Loft",
        floor: "12th Floor",
        type: "Terrace",
        price: "$4.2M",
        area: "2,800",
        beds: 3,
        baths: 3,
        status: "Available",
        description: "Indoor-outdoor living redefined. The Garden Loft features a massive 1,000 sq ft landscaped terrace, seamlessly connected to the living area by sliding glass walls.",
        images: [
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop"
        ],
        features: ["Landscaped Terrace", "Summer Kitchen", "Floor-to-Ceiling Glass", "Media Room"]
    },
    "the-atelier": {
        id: "the-atelier",
        name: "The Atelier",
        floor: "08th Floor",
        type: "Studio",
        price: "Reserved",
        area: "1,900",
        beds: 1,
        baths: 1.5,
        status: "Reserved",
        description: "An artist's dream. Open-plan layout with north-facing light, perfect for a studio or gallery space within the home. Minimalist design with concrete accents.",
        images: [
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2670&auto=format&fit=crop"
        ],
        features: ["North Facing Light", "Concrete Accents", "Open Plan", "Gallery Walls"]
    },
    "east-wing": {
        id: "east-wing",
        name: "East Wing",
        floor: "22nd Floor",
        type: "3 Bed",
        price: "$6.8M",
        area: "3,100",
        beds: 3,
        baths: 2.5,
        status: "Available",
        description: "Classic elegance meets modern luxury. The East Wing offers a traditional layout with separate dining and living rooms, featuring sunrise views over the river.",
        images: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop"
        ],
        features: ["Sunrise Views", "Formal Dining", "Butler's Pantry", "Master Suite"]
    },
    "penthouse-tower": {
        id: "penthouse-tower",
        name: "Penthouse Tower",
        floor: "90th Floor",
        type: "Penthouse",
        price: "$18.5M",
        area: "5,200",
        beds: 5,
        baths: 5.5,
        status: "Available",
        description: "The pinnacle of Real Palace. Dominating the 90th floor, The Penthouse Tower features a private telescope deck, double-height library, and unparalleled visibility of the entire metropolis.",
        images: [
            "https://media.cnn.com/api/v1/images/stellar/prod/111-west-57th-street-quadplex-80-2-credit-to-hayes-davidson.jpg?q=w_2000,c_fill",
            "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2600&auto=format&fit=crop"
        ],
        features: ["Telescope Deck", "Private Library", "Cinema Room", "Wine Vault"]
    }
};