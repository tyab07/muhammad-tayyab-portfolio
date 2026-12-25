export const notes = [
  {
    slug: 'leave-request-validation',
    project: 'agentic-hrms',
    title: 'When should an HR assistant ask a follow-up question?',
    description: 'A two-day leave request shows where a language model can help and where the .NET application should enforce the rules.',
    sections: [
      ['Start with the missing field',
        '“Apply for two days of leave from Monday.” The sentence sounds complete. A leave form might still require a category. If the assistant guesses annual leave, it could draw from the wrong balance. In Agentic HRMS, the assistant asks which type to use.',
        'That question should be narrow. If the employee replies “annual,” the assistant already has the duration and the start day. Asking them to type the entire request again would lose the benefit of a conversation.'],
      ['Keep one decision point',
        'I use the same application logic for the form and the assistant. The model translates a sentence into fields. The application decides whether those fields describe a valid request. That gives me one place to change a rule when the policy changes.',
        'Consider a new requirement for a supporting document. A prompt can explain the requirement to an employee, but the application must enforce it for every entry point. Otherwise a user could receive different decisions depending on how they applied.'],
      ['Test the conversation and the result separately',
        'I would test three conversations with a fixed reference date. First, omit the category and check that no submission occurs. Next, supply the category and check that the original duration survives. Finally, send the same completed request through the form and compare the validation outcome.',
        'The useful assertion is the state of the leave record. A friendly response saying “submitted” is a poor substitute for checking that exactly one request exists with the intended dates and category.']
    ]
  },
  {
    slug: 'testing-campus-rag',
    project: 'fast-ragger',
    title: 'How to test retrieval in a campus RAG assistant',
    description: 'A practical way to tell whether a wrong admissions answer came from document retrieval or from the language model.',
    sections: [
      ['Write the question twice',
        'A university handbook might say “eligibility criteria.” A student might ask “Can I apply for software engineering with my subjects?” FAST_RAGger uses embeddings to bridge that vocabulary gap. To test the search step, I would keep both phrasings and label the same paragraph as evidence for each.',
        'The label needs a campus, program and admissions year. A paragraph about the right degree at another campus can look convincing even when it does not answer the question.'],
      ['Inspect the first three passages',
        'Before asking the model to write a response, record the top three passages returned by ChromaDB. Mark a question as a hit if any of the three contains the required evidence. Divide the number of hits by the number of answerable questions.',
        'For example, eight hits on ten questions would give an 80% hit rate at three. That is an illustrative calculation. To use it for a comparison, keep the same questions and document versions while changing one setting, such as the chunk size.'],
      ['Trace a wrong answer',
        'If a passage contains the cutoff but its heading was split into a different chunk, try keeping the heading with the text. If the right evidence is present and the answer still cites a different program, inspect how those passages are presented to the model.',
        'I would also include a question whose answer is missing from the documents, such as a deadline for a future admissions cycle. Score those separately. In that case the useful response explains what information is missing and directs the student to the admissions office.']
    ]
  }
];
