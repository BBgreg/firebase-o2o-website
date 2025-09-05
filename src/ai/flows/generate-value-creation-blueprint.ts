'use server';
/**
 * @fileOverview Generates a tailored, step-by-step blueprint to identify and execute high-impact activities.
 *
 * - generateValueCreationBlueprint - A function that generates the value creation blueprint.
 * - GenerateValueCreationBlueprintInput - The input type for the generateValueCreationBlueprint function.
 * - GenerateValueCreationBlueprintOutput - The return type for the generateValueCreationBlueprint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateValueCreationBlueprintInputSchema = z.object({
  businessData: z
    .string()
    .describe('Comprehensive data about the business, including financials, operations, market position, and strategic goals.'),
});
export type GenerateValueCreationBlueprintInput = z.infer<typeof GenerateValueCreationBlueprintInputSchema>;

const GenerateValueCreationBlueprintOutputSchema = z.object({
  blueprint: z
    .string()
    .describe('A step-by-step blueprint outlining high-impact activities to improve business value.'),
});
export type GenerateValueCreationBlueprintOutput = z.infer<typeof GenerateValueCreationBlueprintOutputSchema>;

export async function generateValueCreationBlueprint(
  input: GenerateValueCreationBlueprintInput
): Promise<GenerateValueCreationBlueprintOutput> {
  return generateValueCreationBlueprintFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateValueCreationBlueprintPrompt',
  input: {schema: GenerateValueCreationBlueprintInputSchema},
  output: {schema: GenerateValueCreationBlueprintOutputSchema},
  prompt: `You are an expert business consultant specializing in value creation.

  Based on the provided business data, generate a tailored, step-by-step blueprint outlining high-impact activities that will improve the value of the business.

  Business Data: {{{businessData}}}`,
});

const generateValueCreationBlueprintFlow = ai.defineFlow(
  {
    name: 'generateValueCreationBlueprintFlow',
    inputSchema: GenerateValueCreationBlueprintInputSchema,
    outputSchema: GenerateValueCreationBlueprintOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
