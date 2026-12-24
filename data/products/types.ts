
export interface ModelSpec {
    model: string;
    capacity: string;
    interior: string;
    exterior?: string;
    trays?: string;
    power: string;
}

export interface TableCell {
    content: string;
    image?: string;
    colSpan?: number;
    rowSpan?: number;
    isHeader?: boolean;
    align?: 'left' | 'center' | 'right';
}

export interface TableRow {
    cells: TableCell[];
}

export interface ComplexTable {
    rows: TableRow[];
    remark?: string;
}

export interface TechnicalSpec {
    parameter: string;
    details: string;
}

export interface ProductDetail {
    description: string;
    keyFeatures?: string[];
    specifications: TechnicalSpec[];
    models: ModelSpec[];
    regularAttributes: string[];
    addOnsAttributes: string[];
    image?: string;
    images?: string[];
    hideHeroImage?: boolean;
    featureTable?: { heading: string; rows: [string, string][] }; // small label / detail table, e.g. "Features & Equipment"
    imageCaptions?: string[];
    keyFeaturesHeading?: string;
    regularAttributesHeading?: string;
    variantTable?: {
        headers: string[];
        rows: string[][];
        remark?: string | null; // null hides the remark box
    };
    complexTable?: ComplexTable;
    sizeNote?: string; // shown as a large banner when there is no size table
    variantsHeading?: string; // set to show variants as one tabbed "types" section
    variants?: Array<{
        name: string;
        description: string;
        image: string;
        isLogo?: boolean;
        features?: string[];
        specifications?: TechnicalSpec[];
        table?: ComplexTable;
        variantTable?: {
            headers: string[];
            rows: string[][];
            remark?: string;
        };
    }>;
    complianceBadge?: {
        text: string;
        image: string;
    };
}

export interface SubType {
    id: string;
    name: string;
    products: string[];
}

export interface Category {
    id: string;
    title: string;
    description: string;
    subTypes: SubType[];
}
