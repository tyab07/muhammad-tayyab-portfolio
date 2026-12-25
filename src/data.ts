export const github = 'https://github.com/tyab07';
export const linkedin = 'https://www.linkedin.com/in/muhammad-tayyab-76b9923b1/';
export const email = 'tyab.mujahid@gmail.com';
export const resume = '/Muhammad-Tayyab-Resume.pdf';

export const projects = [
  {
    slug:'agentic-hrms', seoTitle:'Agentic HRMS with ASP.NET Core',
    flow:['Leave request', 'Field extraction', 'Application rules'],
    detail:'A request for two days gives a duration. The employee still needs to choose the leave type. Only the completed request goes through the shared validation path.',
    name:'Agentic HRMS', year:'2026',
    category:'AI agents', stack:['C#', 'ASP.NET Core', 'LLM tool calling'],
    summary:'An HR assistant that turns a plain-language request into a validated action, using the same rules as the web app.',
    question:'What happens when a leave request is incomplete?',
    body:[
      '“Apply for two days of leave starting Monday” gives the assistant a date and a duration. If the employee needs to specify a leave type, the assistant asks for it before submitting the request.',
      'I kept the business rules in the application layer. The assistant extracts fields and calls a tool, while the application validates the request just as it would for someone filling out a form.',
      'The public .NET repository shows the underlying HR system. Its API controllers call commands and queries in the Application layer, with domain types in Core and data access in Infrastructure.'
    ],
    links:[['HRMS backend','HRMS-CleanArchitecture']],
  },
  {
    slug:'fast-ragger', seoTitle:'FAST_RAGger campus search with Python and ChromaDB',
    flow:['Student question', 'ChromaDB search', 'Grounded answer'],
    detail:'A search for “what do I need to apply?” should retrieve the relevant eligibility section. Inspecting the passages first helps separate a retrieval error from a poorly worded answer.',
    name:'FAST_RAGger', year:'2025 – Present',
    category:'Retrieval systems', stack:['Python','FastAPI','ChromaDB','React'],
    summary:'A campus assistant that searches university documents to answer questions about admissions, courses, and student life at FAST.',
    question:'How do you find an answer when the wording is different?',
    body:[
      'A new student might ask what they need to get into a program. The university might call that same information “eligibility criteria.” I built a retrieval-augmented generation (RAG) pipeline to bridge that gap.',
      'The Python service converts text into embeddings and keeps them in a persistent ChromaDB collection. At query time it retrieves passages by meaning and supplies them to the language model as context.',
      'The React client and FastAPI backend can be deployed separately. The API handles conversations and message history, so a student can return to a previous chat.'
    ],
    links:[['Python backend','Fast_RAGger_Backened'],['React frontend','Fast_RAGger']],
  },
  {
    slug:'jwt-sessions', seoTitle:'JWT refresh sessions in Express and MongoDB',
    flow:['Sign in', 'Refresh session', 'Logout'],
    detail:'Consider signing out just after receiving an access token. The session record prevents the next refresh. An endpoint that checks only the access token can still accept it until its one-minute lifetime ends.',
    name:'JWT Session Manager', year:'2026',
    category:'Backend', stack:['Node.js','Express','MongoDB','JWT'],
    summary:'An authentication API with short-lived access tokens and server-side sessions that users can revoke at logout.',
    question:'How does logout stop a session from renewing?',
    body:[
      'The authentication API issues a one-minute access token and a seven-day refresh token. An HttpOnly cookie carries the refresh token, and MongoDB stores a hash associated with the session.',
      'On logout the API revokes the session. A later refresh attempt can no longer produce a new access token. An access token issued earlier still has its own short expiration window.',
      'I also built endpoints for registration, login and authenticated profile requests, keeping the user account separate from its active sessions.'
    ],
    links:[['Authentication API','authentication_basics']],
  },
  {
    slug:'nhanes', seoTitle:'NHANES depression prediction with XGBoost and SHAP',
    flow:['Survey sample', 'Model training', 'ROC AUC and SHAP'],
    detail:'To compare the models directly, I would hold the participant set, features and test split fixed. I would apply resampling only to the training folds, then compare both models on the same untouched test examples.',
    name:'NHANES Depression Prediction', year:'2025',
    category:'Machine learning', stack:['Python','XGBoost','scikit-learn','SHAP'],
    summary:'A replication study exploring how data preparation and ensemble models affect depression prediction on US health survey data.',
    question:'How much does the evaluation setup matter?',
    body:[
      'I replicated a published study using about 10,000 NHANES records. The baseline used random undersampling to handle class imbalance and reached a peak area under the ROC curve (AUC) of about 0.70.',
      'A second experiment used over 40,000 participants, additional features, oversampling and an ensemble of tree models. The project reports AUC values of 0.78–0.82 for this phase.',
      'The sample and preprocessing changed between experiments, so these results cannot isolate the effect of the model alone. I used SHAP to explore which features influenced individual predictions.'
    ],
    links:[['Research code','data-science-project']],
  },
  {
    slug:'campus-connect', seoTitle:'CampusConnect messaging in C with TCP and UDP',
    flow:['GTK3 client', 'Threaded server', 'Department inbox'],
    detail:'Imagine a department goes quiet during a meeting. Silence in the chat gives no indication of whether the client is still connected. A periodic heartbeat lets the server track presence independently of chat traffic.',
    name:'CampusConnect', year:'2026',
    category:'Systems', stack:['C','POSIX threads','TCP/UDP','GTK3'],
    summary:'A multithreaded messaging server and desktop client for campus departments, with live presence and broadcasts.',
    question:'Which messages need reliable delivery?',
    body:[
      'A chat message should arrive in order. A presence update can be replaced by the next one. Those different requirements led to two network paths for our campus messaging project.',
      'I built a central server in C that uses POSIX threads to handle simultaneous connections. TCP carries departmental messages, while lightweight UDP heartbeats signal which clients are online.',
      'The GTK3 desktop client displays conversations and presence, and the server can broadcast announcements to connected departments.'
    ],
    links:[['Client and server','CampusConnect']],
  }
];

export const experience = [
  ['Jun – Aug 2026', '.NET Developer', 'PrimeHRMS', 'Built REST endpoints and business logic for an HR platform in C# and .NET, working within the team’s Clean Architecture codebase.'],
  ['2025 – Present', 'Operating Systems Teaching Assistant','FAST-NUCES', 'I lead weekly labs for 40+ students on CPU scheduling, interprocess communication and multithreading. I also write C/C++ reference solutions and grade assignments.'],
  ['2025','Front-End Developer','FBR e-Invoicing · Client project','Led frontend delivery for an invoicing platform the client still uses in production. I built invoice workflows, dashboards and role-based access with React and Redux Toolkit.'],
];
