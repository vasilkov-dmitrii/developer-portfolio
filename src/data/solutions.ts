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
    year: string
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
    year: '2025',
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

/** To add a solution: describe it as its own object above, then list it here. */
export const solutions: Solution[] = [llmChatBridge]
