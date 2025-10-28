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
    issueType: z.enum(['Chemical', 'Biological', 'Physical', 'Unknown']),
    severity: z.enum(['Low', 'Medium', 'High', 'Unknown']),
    location: z.string().describe('The location of the water contamination. Should be "Unknown" if not specified.'),
  }),
  async resolve({ issueDescription }) {
    const { output } = await ai.generate({
      prompt: `Analyze the following issue description and determine the issue type, severity, and location.
      Issue Type should be one of: Chemical, Biological, Physical, or Unknown.
      Severity should be one of: Low, Medium, High, or Unknown.
      Location should be the specific place mentioned. If no location is mentioned, it should be 'Unknown'.
      
      Description: "${issueDescription}"`,
      output: { schema: this.outputSchema },
    });
    return output!;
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
  async resolve({ issueType, severity }) {
    const { text } = await ai.generate({
      prompt: `Based on a ${severity} severity ${issueType} water contamination issue, provide immediate, concise guidance for the user.`,
    });
    return text;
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
  async resolve({ issueDescription, issueType, severity, location }) {
     const { text } = await ai.generate({
      prompt: `Generate a formal report for authorities about a water contamination issue. 
      The report should be based on the following details:
      - Location: ${location}
      - Severity: ${severity}
      - Type: ${issueType}
      - Original Description: "${issueDescription}"`,
    });
    return text;
  },
});

const prompt = ai.definePrompt({
  name: 'reportIssueViaChatbotPrompt',
  tools: [determineIssueDetails, provideGuidance, generateReport],
  input: {schema: ReportIssueViaChatbotInputSchema},
  output: {schema: ReportIssueViaChatbotOutputSchema},
  prompt: `You are a helpful chatbot assisting users in reporting water contamination issues.
  The user will provide a description of the issue. Use the available tools to determine the issue type, severity, and location, provide immediate guidance, and generate a detailed report for the authorities.

  If the user's description is not clear enough to determine the location, issue type, and severity, the tool will return 'Unknown' for those fields. In that case, you must ask the user for more information.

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
