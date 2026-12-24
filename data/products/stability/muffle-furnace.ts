import { ProductDetail } from '../types';

export const muffleFurnace: ProductDetail = {
    description: "Aureole Pharma Tech Muffle Furnance is designed for high-temperature applications, providing a controlled environment for processes requiring precise heat treatment up to 1150°C.",
    keyFeatures: [],
    specifications: [
        { parameter: "Temperature Range", details: "1150 °C" },
        { parameter: "Accuracy", details: "± 5°C" }
    ],
    models: [],
    regularAttributes: [],
    addOnsAttributes: [],
    image: "/products/StabilityChamber-Standalone/muffle-furnace.webp",
    complexTable: {
        rows: [
            {
                cells: [
                    { content: "Model", rowSpan: 2, isHeader: true },
                    { content: "Capacity\n(In Liters)", rowSpan: 2, isHeader: true },
                    { content: "Tray", colSpan: 2, isHeader: true },
                    { content: "Inner Dimension\n(W x D x H) mm", rowSpan: 2, isHeader: true },
                    { content: "Outer Dimension\n(W x D x H) mm", rowSpan: 2, isHeader: true }
                ]
            },
            {
                cells: [
                    { content: "Quantity", isHeader: true },
                    { content: "Dimension", isHeader: true }
                ]
            },
            {
                cells: [
                    { content: "AP_SA_MF-2.0_V**" },
                    { content: "2", align: 'center' },
                    { content: "-", align: 'center' },
                    { content: "100 x 100 x 100", align: 'center' },
                    { content: "150 x 300 x 150", align: 'center' },
                    { content: "-", align: 'center' }
                ]
            },
            {
                cells: [
                    { content: "AP_SA_MF-5.0_V**" },
                    { content: "5", align: 'center' },
                    { content: "-", align: 'center' },
                    { content: "150 x 150 x 150", align: 'center' },
                    { content: "200 x 300 x 200", align: 'center' },
                    { content: "-", align: 'center' }
                ]
            },
            {
                cells: [
                    { content: "AP_SA_MF-10.0_V**" },
                    { content: "10", align: 'center' },
                    { content: "-", align: 'center' },
                    { content: "200 x 200 x 250", align: 'center' },
                    { content: "250 x 350 x 300", align: 'center' },
                    { content: "-", align: 'center' }
                ]
            }
        ],
        remark: "• Customised sizes: every muffle furnace is handcrafted to your space and specification.\n• Power supply: Single Phase 230 V.\n• V** denotes the variant, based on construction and body."
    }
};
