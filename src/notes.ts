const hrms = 'https://github.com/tyab07/HRMS-CleanArchitecture/blob/923f40ad9bef7eefe721e533dbd54c17d65735be/';
const campus = 'https://github.com/tyab07/CampusConnect/blob/337e2bdc88ecd15f39b9eb80fdab9d3a31836f9b/';
const survey = 'https://github.com/tyab07/data-science-project/blob/b07f7efcbe305a2e96fdecb70ce0a671e12f06e8/';

export const notes = [
  {
    slug: 'aspnet-core-duplicate-departments',
    published: '2026-12-25',
    project: 'agentic-hrms',
    title: 'Handling duplicate names in ASP.NET Core and EF Core',
    description: 'Two admins try to create the same department. Follow the request through my HRMS API and see where a duplicate check can fall short.',
    sources: [
      ['DepartmentController.cs', hrms+'HRMS.API/Controllers/DepartmentController.cs#L29-L53'],
      ['DepartmentCommands.cs', hrms+'HRMS.Application/Commands/DepartmentCommands/DepartmentCommands.cs#L10-L18'],
      ['DepartmentRepository.cs', hrms+'HRMS.Infrastructure/Repositories/DepartmentRepository.cs#L32-L54']
    ],
    sections: [
      ['Follow one request',
        'Suppose a company opens a new department called Operations. One administrator creates it, then a colleague submits the same name a minute later. Both forms have all the required fields. Only the first request should create a row.',
        'In my HRMS backend, the POST action in DepartmentController accepts a DepartmentDto. The name of the department and the name of its head are required. The controller sends an AddDepartmentCommand through MediatR. Its handler passes the data to IDepartmentRepository.',
        'The EF Core repository checks for a matching name with FirstOrDefaultAsync. On a match it returns a zero and a message. The controller translates that result into HTTP 400. Otherwise the repository adds the department and calls SaveChangesAsync.'],
      ['Move the requests closer together',
        'Now imagine that both admins press Save at nearly the same moment. Request A looks for Operations and finds nothing. Request B runs the same query before A commits. Both have permission to proceed as far as the application check is concerned.',
        'The important gap sits between the read and the write. Even a perfectly accurate answer to “does this name exist?” can become stale by the time the insert runs. Reading the repository method alone cannot tell me which constraints the deployed database enforces.'],
      ['Define what counts as a duplicate',
        'Before adding an index, I would ask whether Operations and operations should match and whether two branches may each have an Operations department. Those answers determine which values belong in the key.',
        'For company-wide uniqueness I would enforce a unique index on the agreed name key. For branch-level uniqueness I would include the branch identifier. I would keep the early lookup for a helpful message and translate a violation of that specific constraint into a consistent conflict response. Other database errors need their own handling.'],
      ['Test the final row count',
        'My integration test would start two requests against a fresh relational test database using separate contexts. I would arrange for both lookups to finish before either write and then let both saves proceed.',
        'I would check the two responses and query the table. The expected outcome is one successful creation, one understandable duplicate response and exactly one Operations row. Testing only the HTTP responses could miss a second write.']
    ]
  },
  {
    slug: 'tcp-udp-heartbeats-in-c',
    published: '2026-12-25',
    project: 'campus-connect',
    title: 'What a UDP heartbeat tells a TCP chat server in C',
    description: 'In CampusConnect, a ten-second heartbeat also tells the server where to send announcements. The timing of the first packet matters.',
    sources: [
      ['Client heartbeat loop', campus+'campus_client2.c#L95-L110'],
      ['Server broadcast logic', campus+'central_server2.c#L79-L87'],
      ['Registration and first timestamp', campus+'central_server2.c#L103-L116'],
      ['UDP handler and status command', campus+'central_server2.c#L176-L225']
    ],
    sections: [
      ['A quiet chat room',
        'A department can go an hour without sending a message. If I use the time of the last chat message as the online indicator, a quiet department looks exactly like a disconnected one.',
        'In CampusConnect I use TCP for departmental messages and a separate UDP socket for presence and announcements. In the command-line client, a POSIX thread sends a small packet containing the campus name, sleeps for ten seconds and repeats. Someone can read messages all afternoon without typing a word.'],
      ['The return address is part of the message',
        'The client binds its UDP socket to port zero, so the operating system picks an available port. The server knows the address of the TCP connection, but that does not tell it which UDP port the client is listening on.',
        'When recvfrom receives a heartbeat, it also supplies the sender’s address and port. The server finds the campus entry, updates the timestamp and copies the UDP address into the client record. The broadcast loop can now send an announcement back to that socket.',
        'This explains a small detail in the broadcast loop. It checks that the stored UDP port is nonzero before sending. A campus can finish TCP registration before the server has learned its UDP destination.'],
      ['Read the status output carefully',
        'Suppose registration finishes at 09:00:00. The server initializes the heartbeat timestamp immediately. If the first UDP packet is delayed, the status command at 09:00:03 can still report a heartbeat age of three seconds. At that point the stored UDP address may be empty.',
        'Once a packet arrives at 09:00:05, a status check at 09:00:12 reports seven seconds. This time the age measures an observed packet. The same display has described two different events.'],
      ['Give the first packet its own state',
        'I would keep the registration time separate and show “Waiting for first heartbeat” until a packet arrives. After that, I would show the elapsed time since receipt. A missed interval could mean a delayed packet, so I would keep the TCP connection state visible alongside it.',
        'A useful local test would delay the heartbeat thread while leaving the TCP reader running. Send one announcement before the first heartbeat and another after it. The server should skip the unknown destination on the first pass and attempt delivery on the second. To confirm delivery, check the client output too.']
    ]
  },
  {
    slug: 'undersampling-before-train-test-split',
    published: '2026-12-25',
    project: 'nhanes',
    title: 'Why I would split the data before undersampling',
    description: 'A closer look at my NHANES replication pipeline, with an interactive example of how the class balance changes precision.',
    sources: [
      ['Preprocessing and undersampling', survey+'task2/replication_pipeline.py#L46-L64'],
      ['Train/test split and evaluation', survey+'task2/replication_pipeline.py#L79-L101'],
      ['Changes in the second experiment', survey+'task3/README.md']
    ],
    sections: [
      ['What did the test set represent?',
        'In my NHANES replication project, I compared several classifiers on a survey dataset with an uneven class distribution. When I went back through the Python code, the order of three operations stood out. The script fills missing values, balances the classes and then creates the test set.',
        'RandomUnderSampler drops examples from the larger class. The later stratified split preserves the proportions it receives. By then, the sampler has already changed those proportions. A stratified test set can therefore look very different from the original data.'],
      ['Keep the classifier fixed',
        'Imagine 1,000 examples. A hypothetical classifier identifies 80% of positive cases and incorrectly flags 10% of negative cases. With 500 examples in each class, it finds 400 true positives and produces 50 false positives. Its precision is 400 divided by 450, about 89%.',
        'Now use 100 positives and 900 negatives. The same rates give 80 true positives and 90 false positives. Precision drops to about 47%. These are illustrative counts, separate from the survey results. Try changing the mix below.'],
      ['Separate two evaluation problems',
        'Changing the class balance changes the question that precision answers. Fitting a median imputer on the full dataset introduces a different problem. Values in the future test rows help decide what fills the missing training cells. The original script also fits a scaler before the split.',
        'The precision example does not explain a change in ROC AUC. AUC measures how frequently a positive example ranks above a negative one, with half credit for ties. Randomly changing the number of examples in each class can change the uncertainty of that estimate without changing the underlying ranking ability.'],
      ['How I would rerun the comparison',
        'I would set aside a stratified test sample from the original rows first. Inside each training fold I would fit the imputer and encoder, resample only the training rows and fit the model. Validation rows would use the fitted transformations and keep their original class mix.',
        'I would choose the threshold on validation data and report the final confusion matrix alongside precision, recall and ROC AUC on the held-out sample. The later project phase also changed the participant pool and features. To measure the effect of undersampling alone, I would hold those choices fixed and run the same split twice, once with the sampler and once without it.']
    ]
  },
  {
    slug: 'leave-request-validation',
    published: '2026-12-25',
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
    published: '2026-12-25',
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
