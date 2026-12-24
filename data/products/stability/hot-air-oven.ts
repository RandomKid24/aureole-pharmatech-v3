import { ProductDetail } from '../types';

export const hotAirOven: ProductDetail = {
    description: "Aureole Pharma Tech hot air oven offers a controlled heating environment that is ideal for processes such as curing, drying, and conducting high-temperature tests. It delivers exceptional accuracy and superior quality in maintaining the required temperature conditions for these applications.",
    keyFeatures: [],
    specifications: [
        { parameter: "Temperature Range", details: "10°C above ambient to 250°C" },
        { parameter: "Accuracy", details: "± 1°C" },
        { parameter: "Uniformity", details: "± 5°C" }
    ],
    models: [],
    regularAttributes: [
        "Doubled walled with ceramic wool / Rock wool Insulations of 60 mm",
        "High temperature cut-off Settable thermostats"
    ],
    addOnsAttributes: [
        "Hooter System",
        "Extra tray"
    ],
    image: "/Aureole Product 3D/Front Angle/New Hot Air Oven Final 3 Front.webp",
    images: [
        "/Aureole Product 3D/Front Angle/New Hot Air Oven Final 3 Front.webp",
        "/Aureole Product 3D/Left Angle/New Hot Air Oven Final 3 Left.webp",
        "/Aureole Product 3D/Right Angle/New Hot Air Oven Final 3 Right.webp"
    ],
    imageCaptions: ["Front View", "Left View", "Right View"],
    complexTable: {
        rows: [
            {
                cells: [
                    { content: "Model", rowSpan: 2, isHeader: true },
                    { content: "Capacity\n(In Liters)", rowSpan: 2, isHeader: true },
                    { content: "Inner Dimension\n(W x D x H) mm", rowSpan: 2, isHeader: true },
                    { content: "Outer Dimension\n(W x D x H) mm", rowSpan: 2, isHeader: true },
                    { content: "Tray", colSpan: 2, isHeader: true },
                    { content: "Power Supply", rowSpan: 2, isHeader: true }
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
                    { content: "AP_SA_HO2-0.90_V**" },
                    { content: "90", align: 'center' },
                    { content: "450 x 450 x 450", align: 'center' },
                    { content: "640 x 785 x 1030", align: 'center' },
                    { content: "2", align: 'center' },
                    { content: "375 x 450 x 30", align: 'center' },
                    { content: "Single Phase, 230V, 50 Hz", rowSpan: 5, align: 'center' }
                ]
            },
            {
                cells: [
                    { content: "AP_SA_HO2-1.50_V**" },
                    { content: "150", align: 'center' },
                    { content: "500 x 500 x 600", align: 'center' },
                    { content: "690 x 835 x 1180", align: 'center' },
                    { content: "2", align: 'center' },
                    { content: "425 x 500 x 30", align: 'center' }
                ]
            },
            {
                cells: [
                    { content: "AP_SA_HO2-2.00_V**" },
                    { content: "200", align: 'center' },
                    { content: "500 x 500 x 800", align: 'center' },
                    { content: "690 x 835 x 1380", align: 'center' },
                    { content: "2", align: 'center' },
                    { content: "425 x 500 x 30", align: 'center' }
                ]
            },
            {
                cells: [
                    { content: "AP_SA_HO2-2.50_V**" },
                    { content: "250", align: 'center' },
                    { content: "600 x 600 x 700", align: 'center' },
                    { content: "790 x 935 x 1280", align: 'center' },
                    { content: "3", align: 'center' },
                    { content: "525 x 600 x 30", align: 'center' }
                ]
            },
            {
                cells: [
                    { content: "AP_SA_HO2-3.00_V**" },
                    { content: "300", align: 'center' },
                    { content: "600 x 600 x 850", align: 'center' },
                    { content: "790 x 935 x 1430", align: 'center' },
                    { content: "4", align: 'center' },
                    { content: "525 x 600 x 30", align: 'center' }
                ]
            }
        ],
        remark: "• Customised sizes: every hot air oven is handcrafted to your space and specification.\n• V** denotes the variant, based on construction and body."
    }
};
