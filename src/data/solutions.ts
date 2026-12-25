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

/** To add a solution: describe it as its own object above, then list it here. */
export const solutions: Solution[] = [llmChatBridge, proPayCardPayments]
