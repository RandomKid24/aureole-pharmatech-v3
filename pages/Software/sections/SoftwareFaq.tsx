
import React from 'react';

const SoftwareFaq: React.FC = () => {
    const FAQ_DATA = [
        {
            question: "What types of software solutions does Aureole PharmaTech offer?",
            answer: "Aureole PharmaTech offers monitoring, control, data logging, and compliance-focused software solutions for pharmaceutical, laboratory, and research equipment."
        },
        {
            question: "Is Aureole PharmaTech software compliant with regulatory standards?",
            answer: "Yes. The software is designed to support regulatory compliance, including data integrity, audit trails, secure access, and traceable records."
        },
        {
            question: "Can the software be integrated with existing equipment?",
            answer: "Yes. Aureole PharmaTech software is designed for seamless integration with its equipment and can be adapted to existing systems where applicable."
        },
        {
            question: "Does the software support alarms and alerts?",
            answer: "Yes. Real-time alarms, notifications, and alerts are provided to ensure quick response to deviations or system events."
        },
        {
            question: "Is technical support available for the software?",
            answer: "Yes. Aureole PharmaTech offers ongoing technical support, maintenance assistance, and software updates."
        },
        {
            question: "Can reports be generated for audits and documentation?",
            answer: "Yes. The software provides automated reports, graphical data trends, and exportable formats suitable for audits and compliance documentation."
        }
    ];

    return (
        <section className="py-24 bg-transparent">
            <div className="container mx-auto px-6 lg:px-16">
                <div className="max-w-4xl mb-20">
                    <div className="flex items-center gap-4 mb-6">
                        <span className="w-12 h-[2px] bg-aureole-blue"></span>
                        <h2 className="text-[11px] font-black text-aureole-blue">Knowledge base</h2>
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-[950] font-heading text-[#001529] tracking-tighter leading-none">
                        Frequently asked <span className="text-aureole-cyan tracking-normal">Questions.</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {FAQ_DATA.map((faq, idx) => (
                        <details
                            key={idx}
                            open
                            className="group bg-white p-10 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden block list-none [&::-webkit-details-marker]:hidden"
                        >
                            <div className="absolute -top-4 -right-2 text-8xl font-black text-slate-50 opacity-0 group-hover:opacity-100 transition-opacity select-none pointer-events-none">
                                {idx + 1}
                            </div>

                            <div className="relative z-10 space-y-6">
                                <summary className="flex items-start gap-4 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden">
                                    <div className="w-8 h-8 rounded-full bg-aureole-blue/5 flex-shrink-0 flex items-center justify-center text-aureole-blue font-black text-[10px]">
                                        Q
                                    </div>
                                    <h3 className="text-[13px] font-black text-[#001529] leading-snug">
                                        {faq.question}
                                    </h3>
                                </summary>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-aureole-cyan/5 flex-shrink-0 flex items-center justify-center text-aureole-cyan font-black text-[10px]">
                                        A
                                    </div>
                                    <p className="text-[15px] font-medium text-slate-500 tracking-tight leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SoftwareFaq;
