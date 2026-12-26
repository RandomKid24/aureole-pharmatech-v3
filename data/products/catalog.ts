import { Category } from './types';

export const PRODUCT_CATALOG: Category[] = [
    {
        id: "stability",
        title: "Stability Testing Equipments",
        description: "Precision-engineered environmental control systems for accurate temperature and humidity monitoring.",
        subTypes: [
            {
                id: "standalone",
                name: "Stand Alone Chambers",
                products: [
                    "Stability Chamber",
                    "Humidity Chamber",
                    "BOD Incubator",
                    "Cold Chamber",
                    "Deep Freezer (upto -20°C / upto -40°C)",
                    "Ultra Low Deep Freezer (-80°C)",
                    "Photostability Chamber",
                    "Pharma Refrigerator / Dual Zone Chamber",
                    "Hot Air Oven",
                    "Vacuum Oven",
                    "Muffle Furnance"
                ]
            },
            {
                id: "walk-in",
                name: "Walk In Chambers",
                products: [
                    "Walk In Humidity Chamber",
                    "Walk In Cold Chamber",
                    "Walk In BOD Incubator",
                    "Walk In Deep Freezer"
                ]
            }
        ]
    },
    {
        id: "cleanroom",
        title: "Cleanroom Equipments",
        description: "Biosafety cabinets, laminar air flow units and pass boxes for contamination-controlled pharmaceutical and laboratory environments.",
        subTypes: [
            {
                id: "cleanroom-list",
                name: "Cleanroom Equipments",
                products: [
                    "Biosafety Cabinet",
                    "Laminar Air Flow",
                    "Sampling / Dispensing Booth",
                    "Pass Box"
                ]
            }
        ]
    },
    {
        id: "tabletop",
        title: "Table Top Instruments",
        description: "Compact, high-precision laboratory instruments designed for bench-top space optimization.",
        subTypes: [
            {
                id: "all-instruments",
                name: "Standard Instruments",
                products: [
                    "Ultrasonic Bath",
                    "Water Bath",
                    "Steam Bath",
                    "Oil Bath",
                    "Dry Bath",
                    "Air Sampler"
                ]
            }
        ]
    },
    {
        id: "furniture",
        title: "Laboratory Furniture",
        description: "Modular furniture systems and storage solutions designed for ergonomics and durability.",
        subTypes: [
            {
                id: "furniture-list",
                name: "Furniture & Accessories",
                products: [
                    "Modular Laboratory Furniture",
                    "Stainless Steel Items & Accessories"
                ]
            }
        ]
    }
];

/** Products shown in category listings. Anything else is "removed": kept out of the sitemap, prerender and index. */
export const LISTED_PRODUCT_NAMES = new Set(
    PRODUCT_CATALOG.flatMap((c) => c.subTypes.flatMap((s) => s.products))
);
