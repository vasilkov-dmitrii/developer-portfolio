import { Routes } from '../routes'

export type FlowNode = {
    title: string
    tag: string
    note: string
    items: string[]
    kind: 'visible' | 'hidden' | 'external'
}

export type FlowHop = {
    label: string
    text: string
}

/** links[i] connects nodes[i] and nodes[i + 1] */
export type FlowLink = {
    via: string
    forward: FlowHop
    back: FlowHop
}

export type SolutionDiagram = {
    title: string
    alt: string
    nodes: FlowNode[]
    links: FlowLink[]
}

export type SolutionStep = {
    title: string
    text: string
}

export type Solution = {
    slug: string
    title: string
    company: string
    /** Header label for `company`; defaults to "Company". Use for own products. */
    companyLabel?: string
    role: string
    area: string
    summary: string
    plain: string
    card: {
        problem: string
        solution: string
        result: string
    }
    problem: {
        text: string[]
        conflict?: {
            left: { label: string; note: string }
            right: { label: string; note: string }
        }
    }
    approach: {
        lead: string
        text: string[]
    }
    process: SolutionStep[]
    solution: {
        lead: string
        text: string[]
        diagram?: SolutionDiagram
    }
    result: {
        outcome: string
        points: string[]
    }
    contribution: string[]
    stack: string[]
    relatedProject?: Routes
}

const llmChatBridge: Solution = {
    slug: 'llm-chat-bridge',
    title: 'AI assistant in a banking app that couldn’t run the AI library',
    company: 'Access Softek',
    role: 'Frontend Lead',
    area: 'Frontend architecture · AI integration',
    summary:
        'The AI library needed React 18, and the banking app ran React 17. A hidden iframe and a message bridge let the feature go ahead without a platform upgrade.',
    plain: 'The app and the AI tool could not work together directly. Instead of rebuilding the app, I put an invisible helper next to it, like an interpreter in the next room, that carries messages between the app and the AI. The customer just sees a normal chat.',
    card: {
        problem: 'The AI library needs React 18. The banking app ran React 17.',
        solution:
            'Run the library in a hidden iframe and connect it to the app through postMessage.',
        result: 'The assistant was delivered on React 17, with no platform upgrade.',
    },
    problem: {
        text: [
            'The platform was getting an AI assistant for transfers: the customer describes a transfer in plain words, and the assistant prepares it.',
            'It was built on the Vercel AI SDK, whose React hooks need React 18. The app ran React 17, and upgrading a platform used by 100+ credit unions is a project of its own. It came about four months later.',
        ],
        conflict: {
            left: { label: 'Vercel AI SDK', note: 'needs React 18+' },
            right: { label: 'Banking app', note: 'runs React 17' },
        },
    },
    approach: {
        lead: 'Don’t change the app. Give the library its own place to run.',
        text: [
            'The app keeps everything the customer sees and all the banking data. The AI part moves into a small React 18 app with no interface, loaded in a hidden iframe. The two talk through postMessage, the browser’s channel for this.',
        ],
    },
    process: [
        {
            title: 'Built the widget',
            text: 'A React 18 micro-frontend with no UI that runs the chat logic (useChat).',
        },
        {
            title: 'Designed the bridge',
            text: 'Typed, versioned messages over postMessage, starting with a ready handshake.',
        },
        {
            title: 'Routed the AI’s data requests',
            text: 'Tool calls go to the app, which answers in the customer’s session and returns only the fields needed.',
        },
        {
            title: 'Secured it',
            text: 'Each side accepts messages only from the other’s address. The AI fills in a transfer form; the customer confirms it.',
        },
        {
            title: 'Connected the chat',
            text: 'The app draws the chat itself, with loading and error states.',
        },
        {
            title: 'Deployed it separately',
            text: 'Own domain on AWS (S3, CloudFront, Route53), delivered by GitLab CI/CD.',
        },
    ],
    solution: {
        lead: 'One chat for the customer, three pieces under the hood.',
        text: [],
        diagram: {
            title: 'How one message travels',
            alt: 'Diagram: the banking app on React 17 exchanges messages with a hidden iframe on React 18 through postMessage. The iframe runs the Vercel AI SDK and talks to the AI middleware over HTTPS. Customer messages and banking data go from the app to the iframe; replies and requests for data come back.',
            nodes: [
                {
                    kind: 'visible',
                    title: 'Banking app',
                    tag: 'React 17',
                    note: 'What the customer sees',
                    items: [
                        'Chat UI',
                        'Transfer form',
                        'Banking data for the AI',
                    ],
                },
                {
                    kind: 'hidden',
                    title: 'Hidden iframe',
                    tag: 'React 18',
                    note: 'Invisible to the customer',
                    items: [
                        'Chat widget, no UI',
                        'Vercel AI SDK: useChat',
                        'Tool call forwarding',
                    ],
                },
                {
                    kind: 'external',
                    title: 'AI middleware',
                    tag: 'LLM',
                    note: 'Writes the answer',
                    items: ['Language model', 'Tool definitions'],
                },
            ],
            links: [
                {
                    via: 'postMessage',
                    forward: {
                        label: 'messages, data',
                        text: 'The customer writes a message, and the app passes it to the widget.',
                    },
                    back: {
                        label: 'replies, data requests',
                        text: 'Text goes to the chat. Data requests are answered by the app, and the cycle repeats.',
                    },
                },
                {
                    via: 'HTTPS · CORS',
                    forward: {
                        label: 'request',
                        text: 'The widget sends it to the AI middleware.',
                    },
                    back: {
                        label: 'streamed reply',
                        text: 'The reply streams back: text, or a request for data such as the customer’s accounts.',
                    },
                },
            ],
        },
    },
    result: {
        outcome:
            'The AI assistant was delivered on React 17, without waiting for the platform upgrade.',
        points: [
            'For the customer it is one normal chat. The iframe is invisible.',
            'No risk for the platform: the app stayed on React 17, and the widget was released separately.',
            'Easy to remove: when React 18 arrived about four months later, I moved the chat into the app in just over a week and deleted the iframe.',
        ],
    },
    contribution: [
        'Designed the architecture and built the widget and the bridge.',
        'Built most of the app side: chat UI, data handlers, transfer forms and unit tests.',
        'Set up the widget’s delivery to AWS with GitLab CI/CD.',
        'Worked with the backend team, who built the AI middleware.',
    ],
    stack: [
        'Vercel AI SDK (useChat, tool calls)',
        'iframe + postMessage',
        'React',
        'TypeScript',
        'GraphQL',
        'Vite',
        'AWS S3 · CloudFront · Route53',
        'GitLab CI/CD',
        'Jest',
    ],
    relatedProject: Routes.AI_CHAT,
}

const proPayCardPayments: Solution = {
    slug: 'propay-card-payments',
    title: 'Card payments through ProPay, with no card data on the bank’s servers',
    company: 'Access Softek',
    role: 'Senior Frontend Developer',
    area: 'Payments · Third-party integration',
    summary:
        'Customers needed to pay by card inside the banking app. I connected the app directly to ProPay, the payment processor, so the card never passes through the bank’s servers and the customer never leaves the screen.',
    plain: 'Think of a courier. The app hands the customer’s card details straight to the payment company in a sealed envelope and gets back a receipt number. The bank keeps only the receipt number, never the card itself.',
    card: {
        problem:
            'Card data must not reach the bank’s servers, and ProPay’s interface expects a page redirect.',
        solution:
            'Talk to ProPay from the app in the background: send the card directly, then decrypt the reply.',
        result: 'Card payments inside the app. The bank stores only a token.',
    },
    problem: {
        text: [
            'The platform needed “Pay by card”: customers pay into their accounts and loans with a bank card, through ProPay, a payment processor.',
            'Card details should never reach the bank’s servers. ProPay accepts them straight from the browser, but its interface is made for classic web pages: submit a form, get redirected to a result page. In a single-page app that breaks the flow.',
        ],
        conflict: {
            left: { label: 'ProPay interface', note: 'form + page redirect' },
            right: { label: 'Banking app', note: 'single page, no reloads' },
        },
    },
    approach: {
        lead: 'Keep the customer in the app, and let the card bypass the bank.',
        text: [
            'The app speaks ProPay’s protocol itself, in the background. It sends the card straight to ProPay, reads the reply page without showing it and decrypts the result. The bank’s servers get only a token that stands for the card.',
        ],
    },
    process: [
        {
            title: 'Built the ProPay client',
            text: 'A service that encrypts the request settings (AES) with a short-lived key from the backend and decrypts ProPay’s reply.',
        },
        {
            title: 'Sent the card directly',
            text: 'The card form posts from the browser to ProPay. The bank gets a token and a masked number.',
        },
        {
            title: 'Read the reply without a redirect',
            text: 'ProPay answers with a web page. The app parses it in memory, so the customer stays on the screen.',
        },
        {
            title: 'Checked the card first',
            text: 'Card number (Luhn), card type, blocked card ranges and cardholder name match.',
        },
        {
            title: 'Handled every failure',
            text: 'Network errors, ProPay errors and unreadable replies get a clear message. An expired key is renewed automatically.',
        },
        {
            title: 'Built the payment flow',
            text: 'Saved cards, a payment form with fee and total, recurring payments and a confirmation step.',
        },
    ],
    solution: {
        lead: 'The card goes to ProPay. Only a token goes to the bank.',
        text: [],
        diagram: {
            title: 'How a card is added',
            alt: 'Diagram: the banking app in the browser sits between the bank’s servers and ProPay. The app gets a short-lived key from the bank, sends the card data straight to ProPay, receives an encrypted token back and saves only the token and a masked number at the bank.',
            nodes: [
                {
                    kind: 'external',
                    title: 'Bank servers',
                    tag: 'API',
                    note: 'Never see the card',
                    items: ['Issue a short-lived key', 'Store the token'],
                },
                {
                    kind: 'visible',
                    title: 'Banking app',
                    tag: 'Browser',
                    note: 'What the customer sees',
                    items: [
                        'Card form and checks',
                        'ProPay client',
                        'Encrypt, send, decrypt',
                    ],
                },
                {
                    kind: 'external',
                    title: 'ProPay',
                    tag: 'Processor',
                    note: 'Keeps the card',
                    items: ['Stores the card', 'Returns a token'],
                },
            ],
            links: [
                {
                    via: 'GraphQL',
                    forward: {
                        label: 'short-lived key',
                        text: 'The app asks the bank for a short-lived key.',
                    },
                    back: {
                        label: 'token, masked number',
                        text: 'The app saves the token and a masked number at the bank. Payments later use the token.',
                    },
                },
                {
                    via: 'HTTPS',
                    forward: {
                        label: 'card data',
                        text: 'The card goes straight from the browser to ProPay, with the encrypted settings.',
                    },
                    back: {
                        label: 'encrypted token',
                        text: 'ProPay stores the card and replies with an encrypted token, which the app decrypts.',
                    },
                },
            ],
        },
    },
    result: {
        outcome:
            'Customers pay by card without leaving the app, and full card data never reaches the bank’s servers.',
        points: [
            'One smooth flow, with no redirect to a third-party page.',
            'The bank stores only a token and a masked number.',
            'Still in the product. I later hardened its error handling.',
        ],
    },
    contribution: [
        'Built the frontend of the feature from the first commit: card form, saved cards, payment form and confirmation.',
        'Wrote the ProPay client: encryption, direct submission, reply parsing and error handling.',
        'Wrote the card checks and the unit tests, including every failure path of the ProPay call.',
        'Worked with the backend team on the API for keys, saved cards and payments.',
    ],
    stack: [
        'ProPay API',
        'AES encryption',
        'React',
        'TypeScript',
        'GraphQL (Apollo)',
        'React Hook Form',
        'Jest',
    ],
    relatedProject: Routes.D_BANKING,
}

const playwrightVisualTests: Solution = {
    slug: 'playwright-visual-tests',
    title: 'Screenshot tests that cut my team’s manual QA time by about 30%',
    company: 'Access Softek',
    role: 'Senior Frontend Developer',
    area: 'Test automation · Visual regression',
    summary:
        'QA re-checked my team’s transfer screens by hand before each release. Now Playwright opens every screen, takes screenshots and compares them with approved ones on each merge request.',
    plain: 'It is a “spot the difference” game played by a machine. For every code change it photographs each screen and compares the photo with an approved one. People look only when something has changed.',
    card: {
        problem:
            'QA re-checked dozens of transfer screen states by hand, on desktop and mobile.',
        solution:
            'Playwright compares a screenshot of every state with an approved one on each merge request.',
        result: 'About 30% less manual QA time for my team.',
    },
    problem: {
        text: [
            'My team owns the transfer screens of the banking app: between accounts, to other members, loan payments, investments and more. Each has many states, on desktop and mobile.',
            'QA re-checked them by hand before each release. Unit tests could not take this over, because they do not see a shifted button or a missing field.',
        ],
        conflict: {
            left: {
                label: 'Dozens of screen states',
                note: 'desktop + mobile',
            },
            right: { label: 'Checked by hand', note: 'before each release' },
        },
    },
    approach: {
        lead: 'Let a machine do the looking, and tell QA exactly what it covers.',
        text: [
            'Playwright, a browser automation tool, opens each screen with fixed data, takes a screenshot and compares it with an approved one. Tests name the manual test cases they cover, so QA can take those off the hand-checked list.',
        ],
    },
    process: [
        {
            title: 'Fixed data',
            text: 'The app runs as a test build with mocked server replies, so a screen always shows the same accounts and amounts.',
        },
        {
            title: 'Every state, two screen sizes',
            text: 'Form, dropdowns, confirmation, success and error, on desktop and on a phone-sized screen.',
        },
        {
            title: 'Stable screenshots',
            text: 'Tests run in one Docker image, wait for animations to stop and allow a 0.25% pixel difference.',
        },
        {
            title: 'More than pixels',
            text: 'Each screenshot step also checks that no error page is shown and runs an accessibility scan.',
        },
        {
            title: 'Linked to manual test cases',
            text: 'Tests are tagged with the manual test cases they cover.',
        },
        {
            title: 'Part of the pipeline',
            text: 'Runs on merge requests that touch the app. A changed screen fails the pipeline until it is fixed or approved.',
        },
    ],
    solution: {
        lead: 'Every code change gets a visual check before it is merged.',
        text: [],
        diagram: {
            title: 'How a change is checked',
            alt: 'Diagram: a merge request starts Playwright tests in the GitLab pipeline. The tests open a test build of the banking app in a Chromium browser, take screenshots of the transfer screens and compare them with approved ones. The result goes back to the merge request as passed or failed.',
            nodes: [
                {
                    kind: 'external',
                    title: 'Merge request',
                    tag: 'GitLab CI',
                    note: 'Every code change',
                    items: ['Starts the pipeline', 'Shows pass or fail'],
                },
                {
                    kind: 'visible',
                    title: 'Playwright tests',
                    tag: 'Docker',
                    note: 'Do the checking',
                    items: [
                        'Steps of a customer',
                        'Desktop and mobile',
                        'Compare with approved screenshots',
                    ],
                },
                {
                    kind: 'external',
                    title: 'Banking app',
                    tag: 'Test build',
                    note: 'Under test',
                    items: ['Transfer screens', 'Fixed, mocked data'],
                },
            ],
            links: [
                {
                    via: 'Pipeline',
                    forward: {
                        label: 'code change',
                        text: 'A developer opens a merge request, and the pipeline starts the tests.',
                    },
                    back: {
                        label: 'pass or fail',
                        text: 'If a screen changed, the pipeline fails until the change is fixed or approved.',
                    },
                },
                {
                    via: 'Chromium',
                    forward: {
                        label: 'customer steps',
                        text: 'Playwright opens each transfer screen and clicks through it like a customer.',
                    },
                    back: {
                        label: 'screenshots',
                        text: 'It takes a screenshot of every state and compares it with the approved one.',
                    },
                },
            ],
        },
    },
    result: {
        outcome: 'Manual QA time for my team’s screens went down by about 30%.',
        points: [
            'The number is for my team’s transfer screens, not for the whole platform.',
            '85 visual tests run on merge requests, tagged with about 100 manual test cases, with about 250 approved screenshots for each screen size.',
            'Layout bugs show up in the merge request, before the build reaches QA.',
        ],
    },
    contribution: [
        'Created the page objects (reusable screen descriptions) for the internal and investment transfer screens.',
        'Wrote visual tests for pay my loan and new card, payees, skip a payment, sub-user approval, transfer activity and scheduled transfers.',
        'Linked manual test cases to automated tests, in the visual tests and across the transfer unit tests.',
        'Kept the tests reliable as features changed: updated screenshots and fixed unstable tests.',
        'Worked inside the platform’s shared Playwright framework, built by colleagues, together with teammates who wrote most of the transfer tests.',
    ],
    stack: [
        'Playwright',
        'Visual regression',
        'TypeScript',
        'Docker',
        'GitLab CI/CD',
        'axe accessibility checks',
        'Jest',
    ],
    relatedProject: Routes.D_BANKING,
}

const spendlyAiTasks: Solution = {
    slug: 'spendly-ai-tasks',
    title: 'AI receipt scanning without duplicates, double counting or endless spinners',
    company: 'Moneyahead (own product)',
    companyLabel: 'Project',
    role: 'Full Stack Engineer',
    area: 'Full stack · AI integration',
    summary:
        'Moneyahead turns a photo of a receipt into an expense with AI. AI answers are slow and can fail or repeat, so every AI job runs as a tracked task whose answer is accepted only once.',
    plain: 'It works like a ticket at a repair shop. You hand over the receipt and get a ticket, and the shop tells you when the job is done. A ticket can be used only once, and one that nobody answers expires, so nothing is saved twice and no one is left waiting.',
    card: {
        problem:
            'AI answers are slow and can fail, and a repeated answer or a double click can save things twice.',
        solution:
            'Every AI job is a tracked task. The answer comes back through a callback and is accepted only once.',
        result: 'One pattern runs all seven AI features of the app.',
    },
    problem: {
        text: [
            'Moneyahead is my AI budget planner. A core feature: take a photo of a receipt, and AI turns it into an expense with the shop, the date, the category and every item.',
            'An AI answer takes time and can fail, and things can happen twice: a repeated answer, a double click, a second tab. Early versions had two such bugs: a stuck task blocked the screen, and the same analysis could start twice.',
        ],
        conflict: {
            left: { label: 'AI answer', note: 'slow, may fail or repeat' },
            right: { label: 'Expense data', note: 'must be exact' },
        },
    },
    approach: {
        lead: 'Give every AI job a ticket with a status, and let each step happen only once.',
        text: [
            'The app saves a task before it calls the AI. A separate service does the AI work and sends the answer back through a callback. The app accepts it only while the task is still open.',
        ],
    },
    process: [
        {
            title: 'Split the AI into its own service',
            text: 'A .NET service does all the AI work. The Next.js app keeps the users, the data and the interface.',
        },
        {
            title: 'Saved a task first',
            text: 'Each upload becomes a task before the file goes to the AI. Limits are checked up front.',
        },
        {
            title: 'Accepted each answer once',
            text: 'The callback moves the task to “ready for review” in one database step. If it has already moved, the answer is ignored.',
        },
        {
            title: 'Let the user confirm',
            text: 'The parsed receipt waits for review. Confirming creates the expense once, even on a double click.',
        },
        {
            title: 'Cleaned up lost jobs',
            text: 'Every 5 minutes a watchdog fails jobs with no answer for 15 minutes, so the user can retry.',
        },
        {
            title: 'Showed progress live',
            text: 'The service signals when a job ends. The app relays it to the browser, with polling as a fallback.',
        },
    ],
    solution: {
        lead: 'Every result is saved in one place, the callback, and only once.',
        text: [],
        diagram: {
            title: 'How a receipt becomes an expense',
            alt: 'Diagram: the Moneyahead app in the browser sends a receipt photo to the app server. The server saves a task and sends the file to a separate AI service. The service reads the receipt and calls the server back with the result, which is accepted once. The server then tells the browser the receipt is ready for review.',
            nodes: [
                {
                    kind: 'external',
                    title: 'App',
                    tag: 'Web, Android',
                    note: 'What the user sees',
                    items: [
                        'Receipt photo upload',
                        'Live task status',
                        'Review and confirm',
                    ],
                },
                {
                    kind: 'visible',
                    title: 'App server',
                    tag: 'Next.js',
                    note: 'Keeps the records',
                    items: [
                        'Task with a status',
                        'Accepts each answer once',
                        'Watchdog for lost jobs',
                    ],
                },
                {
                    kind: 'external',
                    title: 'AI service',
                    tag: '.NET',
                    note: 'Reads the receipt',
                    items: ['Language model', 'Sends the answer back'],
                },
            ],
            links: [
                {
                    via: 'HTTPS · SSE',
                    forward: {
                        label: 'receipt photo',
                        text: 'The user uploads a receipt. The server checks the limits and saves a task.',
                    },
                    back: {
                        label: 'live status',
                        text: 'The browser learns the receipt is ready. The user reviews it and confirms.',
                    },
                },
                {
                    via: 'HTTP · callback',
                    forward: {
                        label: 'file + context',
                        text: 'The server sends the file to the AI service, with the user’s categories and shops.',
                    },
                    back: {
                        label: 'result callback',
                        text: 'The service reads the receipt and calls back. The server accepts the answer once.',
                    },
                },
            ],
        },
    },
    result: {
        outcome:
            'One pattern now runs all seven AI features of the app, from receipt scanning to bank statement import.',
        points: [
            'A repeated or late answer changes nothing: no duplicate items, no extra usage counted.',
            'A job with no answer in 15 minutes fails with a clear message and a “Try again” link.',
            'Live in Moneyahead, on the web and in the Android app.',
        ],
    },
    contribution: [
        'Designed and built it end to end: the Next.js app, the .NET AI service and the database.',
        'Wrote the task model: statuses, once-only acceptance of answers and the watchdog.',
        'Built the live updates (WebSocket to server-sent events) and the review screen.',
    ],
    stack: [
        'Next.js',
        'TypeScript',
        '.NET',
        'PostgreSQL',
        'Prisma',
        'Server-Sent Events',
        'WebSocket',
        'Zod',
    ],
    relatedProject: Routes.SPENDLY,
}

const goodokNextMigration: Solution = {
    slug: 'goodok-nextjs-seo',
    title: 'From React to Next.js: daily visitors grew from 2,800 to 4,500',
    company: 'MTS Group',
    role: 'Frontend Developer',
    area: 'SEO · Frontend architecture',
    summary:
        'GOOD’OK is the MTS ringback tone service. I built its first version in React, then moved it to Next.js so that search engines receive ready pages.',
    plain: 'A search engine is like a passer-by who only looks in the shop window. The first version kept everything inside the shop, so the window was almost empty. I moved the goods into the window.',
    card: {
        problem:
            'The React app built its pages in the browser, so search engines received an almost empty page.',
        solution:
            'Move the front end to Next.js, where the server returns a ready page with its content.',
        result: 'Daily traffic grew from 2,800 to 4,500 visitors.',
    },
    problem: {
        text: [
            'GOOD’OK lets an MTS subscriber replace the standard dial tone with a melody. I built its first version from scratch in three months, in React, and took it to production.',
            'A React app builds the page in the browser. The server sends an almost empty page, and the content appears only after the scripts run. People do not notice it, but a search engine gets little to read.',
        ],
        conflict: {
            left: { label: 'React app', note: 'page built in the browser' },
            right: {
                label: 'Search engines',
                note: 'read what the server sends',
            },
        },
    },
    approach: {
        lead: 'Build the page on the server, where search engines can read it.',
        text: [
            'Next.js is a framework on top of React that builds pages on the server. I moved the front end to it, so every address returns a ready page with its content, and React takes over in the browser.',
        ],
    },
    process: [
        {
            title: 'Built the prototype',
            text: 'A React app from scratch in three months. It set the architecture of the project.',
        },
        {
            title: 'Released it',
            text: 'Took the prototype to production, with its own routing between screens.',
        },
        {
            title: 'Made it lighter and measurable',
            text: 'Lazy loading cut the size of the first download. Google Analytics tracked 40+ events.',
        },
        {
            title: 'Moved it to Next.js',
            text: 'Rebuilt the front end on Next.js, so the server returns ready pages.',
        },
    ],
    solution: {
        lead: 'The same service, but the page is ready before it reaches the browser.',
        text: [],
        diagram: {
            title: 'How a page is served after the move',
            alt: 'Diagram: a search engine or a visitor asks the Next.js server for a page. The server gets the data from the service API, builds the page and returns it ready, with its content.',
            nodes: [
                {
                    kind: 'external',
                    title: 'Search engine',
                    tag: 'or visitor',
                    note: 'Asks for a page',
                    items: ['Gets a ready page', 'Can read the content'],
                },
                {
                    kind: 'visible',
                    title: 'Next.js server',
                    tag: 'React',
                    note: 'Builds the page',
                    items: [
                        'HTML with the content',
                        'React for the interactive part',
                    ],
                },
                {
                    kind: 'external',
                    title: 'Service API',
                    tag: 'Backend',
                    note: 'Holds the data',
                    items: ['Melody catalog'],
                },
            ],
            links: [
                {
                    via: 'HTTPS',
                    forward: {
                        label: 'page request',
                        text: 'A search engine or a visitor opens an address.',
                    },
                    back: {
                        label: 'ready page',
                        text: 'The server returns the ready page. In the browser, React makes it interactive.',
                    },
                },
                {
                    via: 'REST API',
                    forward: {
                        label: 'data request',
                        text: 'The server asks the service API for the data of that page.',
                    },
                    back: {
                        label: 'page data',
                        text: 'The API answers, and the server builds the page with the content in it.',
                    },
                },
            ],
        },
    },
    result: {
        outcome:
            'Daily traffic grew from 2,800 to 4,500 visitors after the move to Next.js.',
        points: [
            'That is about 60% more visitors a day.',
            'Search engines receive a ready page with its content instead of an almost empty one.',
            'The site still runs on Next.js today.',
        ],
    },
    contribution: [
        'Built the React prototype from scratch in three months and took it to production.',
        'Moved the front end to Next.js for search engines.',
        'Added lazy loading and analytics for 40+ events.',
        'Built a promo widget for the service that was featured on the main MTS website.',
    ],
    stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Styled Components',
        'REST API',
        'Google Analytics',
    ],
    relatedProject: Routes.GOODOK,
}

/** To add a solution: describe it as its own object above, then list it here. */
export const solutions: Solution[] = [
    llmChatBridge,
    proPayCardPayments,
    playwrightVisualTests,
    spendlyAiTasks,
    goodokNextMigration,
]
