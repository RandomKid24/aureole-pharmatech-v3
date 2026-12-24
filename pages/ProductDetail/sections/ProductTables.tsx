
import React from 'react';
import HighlightFrame from '@/components/ui/HighlightFrame';
import {
    Box, Thermometer, Droplets, Target, Layers,
    Maximize, Zap, Gauge, FileCheck, HeartPulse,
    Shield, Clock, Waves, Cpu, Settings, Package, ArrowRight
} from 'lucide-react';

interface ProductTablesProps {
    product: any;
    productName?: string;
}

const ProductTables: React.FC<ProductTablesProps> = ({ product, productName }) => {
    const getRowIcon = (parameter: string) => {
        // Table Top specific check - use generic icon
        const isTableTop = [
            "Ultrasonic Bath", "Water Bath", "Steam Bath",
            "Oil Bath", "Dry Bath", "Air Sampler"
        ].includes(productName || "");

        if (isTableTop) return <Settings size={14} />;

        const p = parameter.toLowerCase();
        if (p.includes('temp')) return <Thermometer size={14} />;
        if (p.includes('humid')) return <Droplets size={14} />;
        if (p.includes('accuracy') || p.includes('resolu') || p.includes('precision') || p.includes('control')) return <Gauge size={14} />;
        if (p.includes('uniform')) return <Layers size={14} />;
        if (p.includes('volume') || p.includes('capacity') || p.includes('size')) return <Maximize size={14} />;
        if (p.includes('power') || p.includes('voltage') || p.includes('supply') || p.includes('heater')) return <Zap size={14} />;
        if (p.includes('compliance') || p.includes('standard')) return <FileCheck size={14} />;
        if (p.includes('safety') || p.includes('protect')) return <Shield size={14} />;
        if (p.includes('material') || p.includes('moc') || p.includes('tank') || p.includes('enclosure')) return <Box size={14} />;
        if (p.includes('lid')) return <Package size={14} />;
        if (p.includes('mechanism') || p.includes('circulation') || p.includes('pump')) return <Waves size={14} />;
        if (p.includes('feature')) return <Target size={14} />;
        return <Settings size={14} />;
    };

    return (
        <div id="sizes" className="scroll-mt-40">
            {/* Small label / detail table (Features & Equipment) */}
            {product.featureTable && (
                <section className="pt-8 pb-2 bg-transparent">
                    <div className="container mx-auto px-6 lg:px-24">
                        <div className="flex items-center gap-3 mb-5">
                            <span className="slant-mark" aria-hidden="true"></span>
                            <h3 className="text-xs font-black tracking-widest text-aureole-cyan uppercase">{product.featureTable.heading}</h3>
                        </div>
                        <HighlightFrame className="border border-slate-200 shadow-sm max-w-3xl">
                            <table className="w-full text-left">
                                <tbody className="divide-y divide-slate-300">
                                    {product.featureTable.rows.map(([label, detail]: [string, string]) => (
                                        <tr key={label}>
                                            <td className="py-2.5 px-5 text-[13px] font-bold text-aureole-blue bg-slate-50/50 border-r border-slate-200 whitespace-nowrap w-40">{label}</td>
                                            <td className="py-2.5 px-5 text-[13px] font-bold text-aureole-slate">{detail}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </HighlightFrame>
                    </div>
                </section>
            )}

            {/* Models and Dimensions Table */}
            {product.models && product.models.length > 0 && (
                <section className="py-8 bg-transparent">
                    <div className="container mx-auto px-6 lg:px-24">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="slant-mark" aria-hidden="true"></span>
                            <h3 className="text-xs font-black tracking-widest text-aureole-cyan uppercase">Models & Dimensions</h3>
                        </div>

                        <HighlightFrame className="border border-slate-200 shadow-md g-top">
                            <table className="w-full text-left min-w-[800px]">
                                <thead>
                                    <tr className="bg-slate-50 text-aureole-slate border-b border-slate-300">
                                        <th className="py-5 px-6 text-[13px] font-bold text-aureole-slate border-r border-slate-200">Model</th>
                                        <th className="py-5 px-6 text-[13px] font-bold text-aureole-slate border-r border-slate-200 text-center">Capacity (L)</th>
                                        <th className="py-5 px-6 text-[13px] font-bold text-aureole-slate border-r border-slate-200 text-center">Interior (W×D×H mm)</th>
                                        {product.models.some((m: any) => m.exterior) && (
                                            <th className="py-5 px-6 text-[13px] font-bold text-aureole-slate border-r border-slate-200 text-center">Exterior (W×D×H mm)</th>
                                        )}
                                        {product.models.some((m: any) => m.trays) && (
                                            <th className="py-5 px-6 text-[13px] font-bold text-aureole-slate border-r border-slate-200 text-center">Trays</th>
                                        )}
                                        <th className="py-5 px-6 text-[13px] font-bold text-aureole-slate text-center">Power</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 text-aureole-slate">
                                    {product.models.map((m: any, i: number) => (
                                        <tr key={i}>
                                            <td className="py-4 px-6 text-[13px] font-bold text-aureole-blue border-r border-slate-200">{m.model}</td>
                                            <td className="py-4 px-6 text-[13px] font-bold border-r border-slate-200 text-center text-aureole-slate">{m.capacity}</td>
                                            <td className="py-4 px-6 text-[13px] font-bold border-r border-slate-200 text-center tracking-normal text-aureole-slate">{m.interior}</td>
                                            {product.models.some((model: any) => model.exterior) && (
                                                <td className="py-4 px-6 text-[13px] font-bold border-r border-slate-200 text-center tracking-normal text-aureole-slate">{m.exterior || '-'}</td>
                                            )}
                                            {product.models.some((model: any) => model.trays) && (
                                                <td className="py-4 px-6 text-[13px] font-bold border-r border-slate-200 text-center text-aureole-slate">{m.trays || '-'}</td>
                                            )}
                                            <td className="py-4 px-6 text-[13px] font-bold text-center text-aureole-slate">{m.power}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </HighlightFrame>

                        <div className="mt-8 g-left p-6 pl-8 bg-slate-50 border border-slate-100">
                            <p className="text-[12px] text-aureole-slate leading-relaxed font-bold tracking-widest">
                                <span className="text-aureole-cyan mr-4">REMARK:</span>
                                Above are standard sizes. Customised sizes are available.
                                <span className="block mt-2 text-[10px] text-slate-500 italic">V** = Variant based upon construction & body.</span>
                            </p>
                        </div>
                    </div>
                </section>
            )}

            {/* Custom Variant Table */}
            {product.variantTable && (
                <section className="py-8 bg-transparent">
                    <div className="container mx-auto px-6 lg:px-24">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="slant-mark" aria-hidden="true"></span>
                            <h3 className="text-xs font-black tracking-widest text-aureole-cyan uppercase">Technical Specifications & Models</h3>
                        </div>

                        <HighlightFrame className="border border-slate-200 shadow-md g-top">
                            <table className="w-full text-left min-w-[800px]">
                                <thead>
                                    <tr className="bg-slate-50 text-aureole-slate border-b border-slate-300">
                                        {product.variantTable.headers.map((header: string, i: number) => (
                                            <th key={i} className={`py-5 px-6 text-[13px] font-bold text-aureole-slate ${i < product.variantTable!.headers.length - 1 ? 'border-r border-slate-200' : ''} ${i === 0 ? '' : 'text-center'}`}>
                                                {header}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 text-aureole-slate">
                                    {product.variantTable.rows.map((row: any[], i: number) => (
                                        <tr key={i}>
                                            {row.map((cell, j) => {
                                                const isLastCell = j === row.length - 1;
                                                const colSpan = isLastCell && row.length < product.variantTable!.headers.length
                                                    ? product.variantTable!.headers.length - j
                                                    : 1;

                                                return (
                                                    <td
                                                        key={j}
                                                        colSpan={colSpan}
                                                        className={`py-4 px-6 text-xs ${j === 0 ? 'font-bold text-aureole-blue bg-slate-50/50' : 'font-bold text-aureole-slate text-center'} ${!isLastCell ? 'border-r border-slate-200' : ''}`}
                                                    >
                                                        {cell}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </HighlightFrame>

                        {product.variantTable.remark !== null && (
                            <div className="mt-8 g-left p-6 pl-8 bg-slate-50 border border-slate-100">
                                <p className="text-[12px] text-aureole-slate leading-relaxed font-bold tracking-widest">
                                    <span className="text-aureole-cyan mr-4">REMARK:</span>
                                    {product.variantTable.remark || "Available in variable sizes (2 Ltr. to 22 Ltr.)"}
                                </p>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Complex Multi-level Table */}
            {product.complexTable && (
                <section className="py-8 bg-transparent">
                    <div className="container mx-auto px-3 lg:px-10">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="slant-mark" aria-hidden="true"></span>
                            <h3 className="text-xs font-black tracking-widest text-aureole-cyan uppercase">Technical Specifications & Models</h3>
                        </div>

                        <HighlightFrame className="border border-slate-200 shadow-md g-top">
                            <table className="w-full text-left border-collapse">
                                <tbody className="divide-y divide-slate-200 text-aureole-slate">
                                    {product.complexTable.rows.map((row: any, i: number) => (
                                        <tr key={i}>
                                            {row.cells.map((cell: any, j: number) => {
                                                const isFirstCol = j === 0 && !cell.isHeader && typeof cell.content === 'string' && !/^(Upper|Lower) /.test(cell.content);
                                                return cell.isHeader ? (
                                                    <th
                                                        key={j}
                                                        colSpan={cell.colSpan || 1}
                                                        rowSpan={cell.rowSpan || 1}
                                                        className={`
                                                        py-3 px-1 lg:px-2 text-[10px] lg:text-xs tracking-normal border border-slate-200
                                                        bg-slate-50 font-bold text-aureole-slate text-center
                                                    `}
                                                    >
                                                        {cell.image && (
                                                            <div className="mb-4 bg-white p-2 border border-slate-100 shadow-sm inline-block mx-auto">
                                                                <img
                                                                    src={cell.image}
                                                                    alt={typeof cell.content === 'string' ? cell.content : 'Hardware'}
                                                                    className="h-24 w-auto object-contain"
                                                                />
                                                            </div>
                                                        )}
                                                        <div className="tracking-normal">
                                                            {cell.content}
                                                        </div>
                                                    </th>
                                                ) : (
                                                    <td
                                                        key={j}
                                                        colSpan={cell.colSpan || 1}
                                                        rowSpan={cell.rowSpan || 1}
                                                        className={`
                                                        py-3 px-1 lg:px-2 text-[10px] lg:text-xs border border-slate-200 font-bold lg:whitespace-nowrap
                                                        ${isFirstCol ? 'bg-slate-50 text-aureole-slate' : 'text-aureole-slate text-center'}
                                                    `}
                                                    >
                                                        {isFirstCol ? (
                                                            <div className="flex items-center gap-2 break-all lg:break-normal">
                                                                <span className="hidden lg:inline text-aureole-blue opacity-50">
                                                                    {getRowIcon(cell.content)}
                                                                </span>
                                                                <span className="capitalize">{cell.content}</span>
                                                            </div>
                                                        ) : (
                                                            cell.content
                                                        )}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </HighlightFrame>

                        {product.complexTable.remark && (
                            <div className="mt-8 g-left py-7 px-8 bg-slate-50 border border-slate-100">
                                <p className="text-[11px] font-bold tracking-widest text-aureole-cyan mb-4">NOTES</p>
                                <ul className="space-y-3">
                                    {product.complexTable.remark.split('\n').map((line, i) => (
                                        <li key={i} className={`flex gap-3 leading-relaxed text-aureole-slate ${line.includes('Customised sizes:') ? 'text-base font-black' : 'text-[14px]'}`}>
                                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aureole-cyan" />
                                            <span>
                                                {line.replace(/^•\s*/, '').split(/(Single Phase 230 V|Three Phase 415 V)/).map((part, j) =>
                                                    j % 2 ? <strong key={j} className="font-bold text-slate-900">{part}</strong> : part
                                                )}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </section>
            )}
            {product.sizeNote && (
                <section className="py-8">
                    <div className="container mx-auto px-6 lg:px-24">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="slant-mark" aria-hidden="true"></span>
                            <h3 className="text-xs font-black tracking-widest text-aureole-cyan uppercase">Sizes</h3>
                        </div>
                        <div className="g-left bg-slate-50 border border-slate-200 p-8 lg:p-10">
                            <p className="max-w-3xl text-xl lg:text-3xl font-black font-heading leading-snug tracking-tight text-aureole-slate">{product.sizeNote}</p>
                            <a href="#enquiry" onClick={(e) => { e.preventDefault(); document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="btn-g group mt-6 inline-flex items-center justify-center gap-3 px-8 py-4 text-[10px] font-black uppercase tracking-widest transition duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aureole-blue">
                                Enquire now
                                <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-200 motion-safe:group-hover:translate-x-1.5 motion-safe:group-focus-visible:translate-x-1.5" />
                            </a>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProductTables;
