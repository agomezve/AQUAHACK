// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview Water contamination issue reporting via chatbot.
 *
 * - reportIssueViaChatbot - A function that handles the issue reporting process.
 * - ReportIssueViaChatbotInput - The input type for the reportIssueViaChatbot function.
 * - ReportIssueViaChatbotOutput - The return type for the reportIssueViaChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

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
  issueType: z.string().describe('The type of water contamination issue.'),
  severity: z.string().describe('The severity of the water contamination.'),
  location: z.string().describe('The location of the water contamination.'),
  guidance: z
    .string()
    .describe('Immediate guidance for the user based on the issue.'),
  report: z
    .string()
    .describe('A detailed report of the issue for the authorities.'),
});
export type ReportIssueViaChatbotOutput = z.infer<
  typeof ReportIssueViaChatbotOutputSchema
>;

export async function reportIssueViaChatbot(
  input: ReportIssueViaChatbotInput
): Promise<ReportIssueViaChatbotOutput> {
  return reportIssueViaChatbotFlow(input);
}

const determineIssueDetails = ai.defineTool({
  name: 'determineIssueDetails',
  description:
    'Determine the issue type, severity, and location of the water contamination issue from the user description.',
  inputSchema: z.object({
    issueDescription: z
      .string()
      .describe(
        'A description of the water contamination issue, provided by the user.'
      ),
  }),
  outputSchema: z.object({
    issueType: z.string().describe('The type of water contamination issue.'),
    severity: z.string().describe('The severity of the water contamination.'),
    location: z.string().describe('The location of the water contamination.'),
  }),
  async resolve(input) {
    // TODO: Implement the logic to determine issue details
    return {
      issueType: 'Unknown',
      severity: 'Unknown',
      location: 'Unknown',
    };
  },
});

const provideGuidance = ai.defineTool({
  name: 'provideGuidance',
  description:
    'Provides immediate guidance to the user based on the issue details.',
  inputSchema: z.object({
    issueType: z.string().describe('The type of water contamination issue.'),
    severity: z.string().describe('The severity of the water contamination.'),
  }),
  outputSchema: z.string().describe('Immediate guidance for the user.'),
  async resolve(input) {
    // TODO: Implement the logic to provide guidance
    return 'Please contact your local water authority.';
  },
});

const generateReport = ai.defineTool({
  name: 'generateReport',
  description:
    'Generates a detailed report of the water contamination issue for the authorities.',
  inputSchema: z.object({
    issueDescription: z
      .string()
      .describe(
        'A description of the water contamination issue, provided by the user.'
      ),
    issueType: z.string().describe('The type of water contamination issue.'),
    severity: z.string().describe('The severity of the water contamination.'),
    location: z.string().describe('The location of the water contamination.'),
  }),
  outputSchema: z.string().describe('A detailed report of the issue.'),
  async resolve(input) {
    // TODO: Implement the logic to generate a detailed report
    return 'A water contamination issue has been reported.';
  },
});

const prompt = ai.definePrompt({
  name: 'reportIssueViaChatbotPrompt',
  tools: [determineIssueDetails, provideGuidance, generateReport],
  input: {schema: ReportIssueViaChatbotInputSchema},
  output: {schema: ReportIssueViaChatbotOutputSchema},
  prompt: `You are a helpful chatbot assisting users in reporting water contamination issues.
  The user will provide a description of the issue. Use the available tools to determine the issue type, severity, and location, provide immediate guidance, and generate a detailed report for the authorities.

  Description: {{{issueDescription}}}
  Language: {{{userLanguage}}}
  `,
});

const reportIssueViaChatbotFlow = ai.defineFlow(
  {
    name: 'reportIssueViaChatbotFlow',
    inputSchema: ReportIssueViaChatbotInputSchema,
    outputSchema: ReportIssueViaChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
