"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateValueCreationBlueprint } from "@/ai/flows/generate-value-creation-blueprint";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Wand2 } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

const formSchema = z.object({
  businessData: z.string().min(50, {
    message: "Please provide at least 50 characters about your business.",
  }),
});

export default function BlueprintGenerator() {
  const [blueprint, setBlueprint] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessData: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setBlueprint(null);
    try {
      const result = await generateValueCreationBlueprint(values);
      setBlueprint(result.blueprint);
    } catch (error) {
      console.error("Error generating blueprint:", error);
      // Here you could use a toast to show an error message
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="blueprint" className="bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Generate Your Value Creation Blueprint
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-xl">
            Our AI-powered tool analyzes your business data to create a tailored, step-by-step plan for high-impact growth.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="h-6 w-6 text-primary" />
                Describe Your Business
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="businessData"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Business Data</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe your business, including its industry, products/services, target market, financials, operations, market position, and strategic goals..."
                            className="min-h-[200px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          The more detail you provide, the better the blueprint.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      "Generate Blueprint"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
          
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Your Custom Blueprint</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="space-y-4">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-3/4 mt-4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </div>
              )}
              {blueprint ? (
                <div className="prose prose-sm max-w-none whitespace-pre-wrap font-sans">
                  {blueprint}
                </div>
              ) : !isLoading && (
                <div className="text-center text-muted-foreground py-10">
                  <p>Your generated blueprint will appear here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
