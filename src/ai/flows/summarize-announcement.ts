'use server';

/**
 * @fileOverview Announcement summarization AI agent.
 *
 * - summarizeAnnouncement - A function that handles the announcement summarization process.
 * - SummarizeAnnouncementInput - The input type for the summarizeAnnouncement function.
 * - SummarizeAnnouncementOutput - The return type for the summarizeAnnouncement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAnnouncementInputSchema = z.object({
  announcementContent: z
    .string()
    .describe('The full text content of the announcement to be summarized.'),
});
export type SummarizeAnnouncementInput = z.infer<typeof SummarizeAnnouncementInputSchema>;

const SummarizeAnnouncementOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the announcement, highlighting the main points.'),
});
export type SummarizeAnnouncementOutput = z.infer<typeof SummarizeAnnouncementOutputSchema>;

export async function summarizeAnnouncement(
  input: SummarizeAnnouncementInput
): Promise<SummarizeAnnouncementOutput> {
  return summarizeAnnouncementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAnnouncementPrompt',
  input: {schema: SummarizeAnnouncementInputSchema},
  output: {schema: SummarizeAnnouncementOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing announcements for college students.

  Please provide a concise summary of the following announcement, focusing on the key information students need to know:

  Announcement:
  {{announcementContent}}
  `,
});

const summarizeAnnouncementFlow = ai.defineFlow(
  {
    name: 'summarizeAnnouncementFlow',
    inputSchema: SummarizeAnnouncementInputSchema,
    outputSchema: SummarizeAnnouncementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
