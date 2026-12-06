import DirectAnswers from '../components/DirectAnswers';
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { productLd, SITE_URL } from '../data/pageSeo';
import { PRODUCT_SEO_DATA } from '../data/seoMetadata';
import { PRODUCT_DETAILS, LISTED_PRODUCT_NAMES } from '../data/products';
import { findValuesBySlug } from '../utils/urlUtils';
import { ArrowLeft } from 'lucide-react';
import ProductHero from './ProductDetail/sections/ProductHero';
import TechnicalDashboard from './ProductDetail/sections/TechnicalDashboard';
import ProductTables from './ProductDetail/sections/ProductTables';
import VariantSections from './ProductDetail/sections/VariantSections';
import ProductEnquiry from './ProductDetail/sections/ProductEnquiry';
import InfrasArchitecture from '../components/sections/InfrasArchitecture';
import ServiceCentersGrid from '../components/sections/ServiceCentersGrid';
import RelatedProducts from '../components/sections/RelatedProducts';
import ProductSectionNav from '../components/ui/ProductSectionNav';
import CustomSizeStrip from '../components/sections/CustomSizeStrip';
import ChamberAnatomy from '../components/sections/ChamberAnatomy';

import CategoryHero from '../components/ui/CategoryHero';

import SSAccessoriesGrid from './ProductDetail/sections/SSAccessoriesGrid';

const ProductDetail: React.FC = () => {
    const { productName } = useParams<{ productName: string }>();
    const { product, originalName } = findValuesBySlug(productName || '', PRODUCT_DETAILS);
    const decodedName = originalName || '';

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [decodedName]);

    const seoData = PRODUCT_SEO_DATA[decodedName];
    const removed = !LISTED_PRODUCT_NAMES.has(decodedName);


    if (!product) {
        return (
            <div className="pt-40 min-h-screen bg-transparent container mx-auto px-6 lg:px-24">
                <SEO title="Product not found | Aureole Pharma Tech" description="This product page could not be found." noindex />
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl font-[950] text-[#001529] uppercase tracking-tighter mb-8">Specification Pending.</h1>
                    <Link to="/products" className="inline-flex items-center gap-4 px-10 py-5 btn-g text-white text-[10px] font-black uppercase tracking-widest transition-all">
                        <ArrowLeft size={16} /> Back to Catalog
                    </Link>
                </div>
            </div>
        );
    }

    if (decodedName === "Stainless Steel Items & Accessories" || decodedName === "Modular Laboratory Furniture") {
        return (
            <div className="pt-24 min-h-screen bg-transparent">
                <SEO 
                    title={seoData?.title} 
                    description={seoData?.description} 
                    noindex={removed}
                canonical={`${SITE_URL}/products/${productName}/`}
                    jsonLd={[productLd(decodedName, seoData?.description || product.description, `${SITE_URL}/products/${productName}/`, product.images || (product.image ? [product.image] : []))]}
                />
                <CategoryHero
                    title={decodedName === "Modular Laboratory Furniture" ? "LABORATORY" : "STAINLESS"}
                    subtitle={decodedName === "Modular Laboratory Furniture" ? "FURNITURE" : "Accessories"}
                    description={product.description}
                    watermark={decodedName === "Modular Laboratory Furniture" ? "FURNITURE" : "ACCESSORIES"}
                    showAccent={false}
                />
                <SSAccessoriesGrid product={product} />
                <ProductEnquiry />
            </div>
        );
    }

    const showInfras = decodedName === "Humidity Chamber" || decodedName === "Walk In Humidity Chamber";

    return (
        <div className="pt-24 min-h-screen bg-transparent selection:bg-aureole-blue selection:text-white">
            <SEO 
                title={seoData?.title} 
                description={seoData?.description} 
                noindex={removed}
                canonical={`${SITE_URL}/products/${productName}/`}
                    jsonLd={[productLd(decodedName, seoData?.description || product.description, `${SITE_URL}/products/${productName}/`, product.images || (product.image ? [product.image] : []))]}
            />
            <ProductHero product={product} decodedName={decodedName} />
            <ProductSectionNav />
            <TechnicalDashboard product={product} decodedName={decodedName} />
            {showInfras && <InfrasArchitecture />}
            {decodedName === "Walk In Humidity Chamber" && <ChamberAnatomy variant="humidity" />}
            {decodedName === "Walk In Cold Chamber" && <ChamberAnatomy variant="cold" />}
            {decodedName === "Walk In BOD Incubator" && <ChamberAnatomy variant="bod" />}
            <ProductTables product={product} productName={decodedName} />
            <VariantSections product={product} />
            <CustomSizeStrip product={product} />
            {(decodedName === "Walk In Humidity Chamber" || 
              decodedName === "Walk In Cold Chamber" || 
              decodedName === "Walk In BOD Incubator" || 
              decodedName === "Walk In Deep Freezer") && (
                <ServiceCentersGrid productName={decodedName} />
            )}
            <DirectAnswers />
            <RelatedProducts productName={decodedName} />
            <ProductEnquiry />
        </div>

    );
};

export default ProductDetail;
