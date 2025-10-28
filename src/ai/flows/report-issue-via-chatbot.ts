'use server';

/**
 * @fileOverview Water contamination issue reporting via chatbot.
 *
 * - reportIssueViaChatbot - A function that handles the issue reporting process.
 * - ReportIssueViaChatbotInput - The input type for the reportIssueViaChatbot function.
 * - ReportIssueViaChatbotOutput - The return type for the reportIssueViaChatbot function.
 */

import { z } from 'genkit';

const ReportIssueViaChatbotInputSchema = z.object({
  issueDescription: z
    .string()
    .describe(
      'A description of the water contamination issue, provided by the user via voice or text in their local language.'
    ),
  userLanguage: z
    .string()
    .optional()
    .describe('The language of the user input, if detectable.'),
});
export type ReportIssueViaChatbotInput = z.infer<
  typeof ReportIssueViaChatbotInputSchema
>;

const ReportIssueViaChatbotOutputSchema = z.object({
  problem: z.enum(['BROKEN_PUMP', 'TURBID_WATER', 'DEAD_ANIMALS', 'BAD_SMELL', 'SICKNESS_AFTER_DRINKING', 'Unknown']).describe('The type of water contamination issue.'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'Unknown']).describe('The priority of the water contamination.'),
  location: z.string().describe('The location of the water contamination.'),
  guidance: z
    .string()
    .describe('Immediate guidance for the user based on the issue.'),
  report: z
    .string()
    .describe('A detailed report of the issue for the authorities.'),
  description: z.string().describe('A summary of the problem reported by the user.')
});
export type ReportIssueViaChatbotOutput = z.infer<
  typeof ReportIssueViaChatbotOutputSchema
>;

export async function reportIssueViaChatbot(
  input: ReportIssueViaChatbotInput
): Promise<ReportIssueViaChatbotOutput> {
  const flowiseApiUrl = process.env.NEXT_PUBLIC_FLOWISE_API_URL;

  if (!flowiseApiUrl) {
    throw new Error('Flowise API URL is not configured. Please set NEXT_PUBLIC_FLOWISE_API_URL in your .env file.');
  }

  try {
    const response = await fetch(flowiseApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        // This assumes Flowise expects a question field. Adjust if necessary.
        question: input.issueDescription,
      }),
    });

    if (!response.ok) {
      throw new Error(`Flowise API returned an error: ${response.statusText}`);
    }

    const result = await response.json();
    
    // We are assuming the response from Flowise can be parsed into a JSON object
    // that may be a stringified JSON.
    const output = typeof result === 'string' ? JSON.parse(result) : result;


    // Validate the output against the schema
    return ReportIssueViaChatbotOutputSchema.parse(output);

  } catch (error) {
    console.error('Error calling Flowise API:', error);
    // In case of error, return a result that can be handled by the frontend
    return {
        problem: 'Unknown',
        priority: 'Unknown',
        location: 'Unknown',
        guidance: 'An error occurred while trying to connect to the chatbot service. Please check the configuration.',
        report: 'Error connecting to chatbot service.',
        description: 'No description available due to an error.'
    }
  }
}
