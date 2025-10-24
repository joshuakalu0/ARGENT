
'use server';

/**
 * @fileOverview Provides personalized product recommendations based on user history.
 *
 * - getPersonalizedRecommendations - A function to retrieve personalized product recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  browsingHistory: z
    .array(z.string())
    .describe('List of product IDs representing the user browsing history.'),
  purchaseHistory: z
    .array(z.string())
    .describe('List of product IDs representing the user purchase history.'),
  stylePreferences: z
    .string()
    .optional()
    .describe('Optional description of the user style preferences.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendedProducts: z
    .array(z.string())
    .describe('List of product IDs recommended for the user.'),
  reasoning: z.string().describe('Explanation of why these products were recommended.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const productRecommendationPrompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are a personal stylist providing product recommendations for Argent customers.

  Based on the customer's browsing history, purchase history, and stated style preferences, recommend a set of products that would complement their existing wardrobe and style.

  Browsing History: {{browsingHistory}}
  Purchase History: {{purchaseHistory}}
  Style Preferences: {{stylePreferences}}

  Consider the customer's past behavior and preferences to identify products that align with their taste and offer suggestions for items they may not have discovered yet.

  Return a list of product IDs, and briefly explain why each product was recommended.

  Output should be a JSON object with "recommendedProducts" (array of product IDs) and "reasoning" (string explanation).`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await productRecommendationPrompt(input);
    return output!;
  }
);
