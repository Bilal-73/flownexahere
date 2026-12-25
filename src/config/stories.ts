/**
 * How each project explains itself in plain words: on the work cards and at the top of its page.
 * Technical details stay in src/content/projects.
 */
export interface Story {
  /** File name in src/content/projects */
  id: string;
  look: "green" | "dark" | "light";
  title: string;
  rows: [label: string, text: string][];
  link: string;
}
export const stories: Story[] = [
  {
    id: "research-rag",
    look: "green",
    title: "Answers that show their source",
    rows: [
      ["The problem", "Chatbots often invent answers. Researchers need to see exactly where a claim comes from."],
      ["What it does", "Searches 50 research papers, answers in plain words and names the exact section. If the papers do not say, it tells you."],
    ],
    link: "Watch it work",
  },
  {
    id: "pr-review-automation",
    look: "dark",
    title: "A code reviewer that never waits",
    rows: [
      ["The problem", "Reviewers hear about code changes late, then find the same mistakes again and again."],
      ["What it does", "Reads every changed file, scores it out of 10, sends the team a summary and prepares the fixes."],
      ["Who decides", "A person reviews and approves every fix."],
    ],
    link: "See how it works",
  },
  {
    id: "resume-screener",
    look: "light",
    title: "Resumes sorted before you open them",
    rows: [
      ["The problem", "Someone opens every resume, decides which role it fits and copies out the contact details."],
      ["What it does", "Reads PDF, Word and text files, predicts the job category and pulls out the email and phone number."],
      ["Useful for", "Any team that receives a lot of applications."],
    ],
    link: "See how it works",
  },
  {
    id: "meditranscribe",
    look: "dark",
    title: "The visit writes its own notes",
    rows: [
      ["The problem", "Writing notes takes a doctor’s attention away from the patient."],
      ["What it does", "Turns the conversation into text as it happens, then into structured notes for the health record."],
      ["Useful for", "Clinics that type up every visit."],
    ],
    link: "",
  },
  {
    id: "neurosymbolic-vqa",
    look: "light",
    title: "Ask a picture a question",
    rows: [
      ["The problem", "Image recognition can name what is in a photo, but it cannot reason about it."],
      ["What it does", "Finds the objects first, then applies clear rules to work out the answer."],
      ["Useful for", "Checking photos of products or shelves against your own rules."],
    ],
    link: "",
  },
];
