import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../ui/button";
import { BookOpen, Download } from "lucide-react";

const faqs = [
    {
        question: "Who is Asset Accelerator for?",
        answer: "Our platform is designed for small to medium-sized business owners, entrepreneurs, and leadership teams who are focused on sustainable growth and maximizing their company's value for a future exit or transition."
    },
    {
        question: "How does the AI blueprint generator work?",
        answer: "Our AI tool uses a sophisticated language model trained on vast amounts of business consulting data. By analyzing the data you provide, it identifies patterns and best practices to generate a customized, actionable blueprint tailored to your specific situation."
    },
    {
        question: "Is my business data secure?",
        answer: "Absolutely. We prioritize data security and confidentiality. All data submitted is encrypted and processed securely. We do not store your business data after your session ends."
    },
    {
        question: "What if I need more personalized help?",
        answer: "The AI blueprint is a great starting point. For hands-on, personalized consulting and implementation support, please use the 'Work With Us' form to get in touch with our team of expert advisors."
    }
];

const resources = [
    {
        title: "The Ultimate Guide to Business Valuation",
        description: "Learn the methodologies and key metrics that determine your company's worth.",
    },
    {
        title: "Due Diligence Checklist for Sellers",
        description: "Prepare for a smooth and successful exit with our comprehensive checklist.",
    },
    {
        title: "5 Strategies to Boost Operating Margins",
        description: "Actionable tips for improving profitability and operational efficiency.",
    },
]

export default function FaqResources() {
    return (
        <section id="faq" className="bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                        FAQs & Resource Library
                    </h2>
                    <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-xl">
                        Your questions answered and a library of actionable content to guide your growth.
                    </p>
                </div>
                <div className="grid gap-12 md:grid-cols-2">
                    <div>
                        <h3 className="text-2xl font-semibold mb-4 text-center md:text-left">Frequently Asked Questions</h3>
                        <Accordion type="single" collapsible className="w-full">
                            {faqs.map((faq, index) => (
                                <AccordionItem value={`item-${index}`} key={index}>
                                    <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                                    <AccordionContent className="text-base text-muted-foreground">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                    <div>
                        <h3 className="text-2xl font-semibold mb-4 text-center md:text-left">Actionable Resources</h3>
                        <div className="space-y-4">
                            {resources.map((resource, index) => (
                                <Card key={index} className="shadow-sm">
                                    <CardHeader className="flex flex-row items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-md">
                                            <BookOpen className="h-6 w-6 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <CardTitle>{resource.title}</CardTitle>
                                            <CardDescription>{resource.description}</CardDescription>
                                        </div>
                                        <Button variant="ghost" size="icon">
                                            <Download className="h-5 w-5"/>
                                            <span className="sr-only">Download</span>
                                        </Button>
                                    </CardHeader>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
