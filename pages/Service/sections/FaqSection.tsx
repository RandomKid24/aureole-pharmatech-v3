
import React from 'react';
import { Plus } from 'lucide-react';

const FaqSection: React.FC = () => {
    const FAQ_DATA = [
        {
            question: "What services does Aureole PharmaTech provide?",
            answer: "We help you choose, install and maintain your equipment, with troubleshooting, warranty and after-sales support."
        },
        {
            question: "How can I contact Aureole PharmaTech for service support?",
            answer: "You can contact the service team through phone, email, or the website’s online inquiry form for prompt assistance."
        },
        {
            question: "Does Aureole PharmaTech offer after-sales support?",
            answer: "Yes. We provide warranty service, safety notifications, product updates and customer training where required."
        },
        {
            question: "How does Aureole PharmaTech ensure product quality?",
            answer: "Product quality is ensured through strict regulatory compliance, multiple certifications, and rigorous internal quality control processes at every stage of manufacturing."
        },
        {
            question: "Does Aureole PharmaTech operate internationally?",
            answer: "Yes. We serve clients in India and abroad, and adapt to local regulations."
        },
        {
            question: "What sustainability practices does Aureole PharmaTech follow?",
            answer: "We source ethically, manufacture responsibly and take part in community initiatives."
        }
    ];

    return (
        <section className="py-24 border-t border-slate-100 bg-white">
            <div className="container mx-auto px-6 lg:px-16">
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-4xl font-[950] font-heading tracking-tighter text-aureole-slate mb-16 text-center leading-none">
                        Frequently Asked <span className="text-aureole-cyan">Questions</span>
                    </h3>
                    <div className="space-y-4">
                        {FAQ_DATA.map((faq, idx) => (
                            <details
                                key={idx}
                                className="group bg-white border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                            >
                                <summary
                                    className="w-full flex items-center justify-between p-7 text-left hover:bg-slate-50 transition-colors cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden"
                                >
                                    <span className="text-base font-bold font-heading text-aureole-slate tracking-tight pr-4">
                                        {faq.question}
                                    </span>
                                    <span className="p-1 border border-slate-100 text-aureole-blue group-open:bg-aureole-cyan group-open:text-white group-open:border-aureole-cyan transition-all shrink-0">
                                        <Plus className="w-4 h-4 transition-transform duration-300 group-open:rotate-45" />
                                    </span>
                                </summary>
                                <div className="p-7 pt-0 border-t border-slate-50 bg-slate-50/20">
                                    <p className="text-base font-sans font-medium text-slate-500 tracking-tight leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
