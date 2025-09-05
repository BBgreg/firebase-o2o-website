import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "Is this just another consulting service?",
        answer: "No. Consultants give you binders of advice. We are owner-operators who provide a proven, actionable blueprint and work alongside you to implement it. It's a 'done-with-you' system, not a 'do-it-yourself' report. We are You!"
    },
    {
        question: "My business is unique. Will this Value Creation Sprint work for me?",
        answer: "We exclusively work with North American-based manufacturing, construction, trucking, distribution, industrial, and non-tech service companies. While every business has its nuances, the core principles of value creation are universal. We tailor the blueprint to your specific situation for optimal outcomes."
    },
    {
        question: "How much time is required from me?",
        answer: "This is an intensive program designed for owners who are serious about significant results. Expect to dedicate 4-6 hours per week to working on your business, not just in it. Our goal is to free up your time and focus for long-term growth and profitability."
    },
    {
        question: "What is the investment for the Value Creation Sprint?",
        answer: "Our program is a premium offering for owners who understand that investing in a predictable system yields an outsized ROI and dramatically maximizes their exit value. We discuss the specific investment on our initial Right-Fit Call to ensure it's a mutual match and the right solution for your goals."
    }
];

export default function FaqSection() {
    return (
        <section id="faq" className="bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                        Frequently Asked Questions
                    </h2>
                </div>
                <div className="max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground pt-2">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    )
}