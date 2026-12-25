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
        'The AI library needed React 18, and the banking platform ran React 17. I ran the library in a hidden iframe and connected it to the app with a message bridge, so the AI assistant did not have to wait for a platform upgrade.',
    plain: 'The banking app and the AI tool could not work together directly. Rather than rebuild the app for one feature, I placed a small invisible helper next to it, like an interpreter in the next room. The app passes the customer’s message to the helper, the helper talks to the AI and brings the answer back. When the AI needs to know something, such as which accounts the customer has, the helper asks the app. The customer just sees a normal chat.',
    card: {
        problem: 'The AI library needs React 18. The banking app ran React 17.',
        solution:
            'Run the library in a hidden iframe and connect it to the app through postMessage.',
        result: 'The assistant was delivered on React 17, with no platform upgrade.',
    },
    problem: {
        text: [
            'The banking platform was getting an AI assistant for transfers. The customer writes what they want in plain words, for example to pay a loan or move money to another account, and the assistant prepares the transfer.',
            'The chat was built on the Vercel AI SDK. Its useChat hook handles the conversation and the streamed replies, and its tool calls let the AI ask for the data it needs, such as the customer’s accounts.',
            'The SDK’s React hooks need React 18 or newer. The banking app was on React 17, so the library could not run inside it.',
            'Upgrading React across a platform used by 100+ credit unions is a project of its own. That upgrade did happen, but about four months later.',
        ],
        conflict: {
            left: { label: 'Vercel AI SDK', note: 'needs React 18+' },
            right: { label: 'Banking app', note: 'runs React 17' },
        },
    },
    approach: {
        lead: 'Don’t change the app. Give the library its own place to run.',
        text: [
            'I split the chat in two. The banking app keeps everything the customer sees and everything that touches banking data: the chat window, the transfer form and the calls to the bank’s API. The part that talks to the AI moves out into a small separate app built on React 18.',
            'That small app has no interface of its own. It loads in a hidden iframe, which is a separate invisible page inside the banking app, so the two React versions never meet. The two pages talk through postMessage, the browser’s standard channel for this.',
            'This kept the SDK, left the platform untouched and limited the new code to one small isolated piece.',
        ],
    },
    process: [
        {
            title: 'Built the widget as a separate app',
            text: 'A small React 18 micro-frontend with no interface. It runs useChat, keeps the conversation and catches every tool call the AI makes.',
        },
        {
            title: 'Designed the message bridge',
            text: 'A typed, versioned set of messages over postMessage. The widget starts with a handshake: it reports that it is ready and receives its settings. After that the app sends the customer’s messages, and the widget sends back the conversation, its status and any errors.',
        },
        {
            title: 'Turned tool calls into requests to the app',
            text: 'The AI has no access to banking data, and it should not have. When it asks for accounts or transfer options, the widget forwards the request to the app and waits. The app fetches the data in the customer’s own session, returns only the fields the AI needs, and the conversation continues.',
        },
        {
            title: 'Locked the bridge down',
            text: 'Each side accepts messages only from the other’s exact address and ignores everything else. The AI never makes a transfer itself: it fills in a transfer form in the app, and the customer checks and confirms it.',
        },
        {
            title: 'Connected it to the banking app',
            text: 'The app loads the hidden iframe and draws the chat with its own components. It shows a loader until the widget is ready, blocks sending while the AI is answering and shows a clear message if something fails.',
        },
        {
            title: 'Hosted and automated the widget',
            text: 'The widget lives on its own domain on AWS (S3, CloudFront, Route53). A GitLab CI/CD pipeline builds and deploys it to the development and production environments, separately from the banking app.',
        },
    ],
    solution: {
        lead: 'One chat for the customer, three cooperating pieces under the hood.',
        text: [
            'The banking app shows the conversation and owns the customer’s data. The hidden widget runs the conversation with the AI. The AI middleware, built by the backend team, talks to the language model.',
            'A transfer always ends the same way: the AI opens a form that is already filled in, and the customer checks it and confirms.',
        ],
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
                        text: 'The customer types a message. The app passes it to the hidden widget.',
                    },
                    back: {
                        label: 'replies, data requests',
                        text: 'The widget hands the reply to the app. Text appears in the chat. A data request is answered by the app in the customer’s session, and the cycle repeats until the transfer form is ready.',
                    },
                },
                {
                    via: 'HTTPS · CORS',
                    forward: {
                        label: 'request',
                        text: 'The widget sends the conversation to the AI middleware through the Vercel AI SDK.',
                    },
                    back: {
                        label: 'streamed reply',
                        text: 'The reply streams back: text for the customer, or a request for data the AI needs, such as the list of accounts.',
                    },
                },
            ],
        },
    },
    result: {
        outcome:
            'The AI assistant was delivered on React 17, without waiting for the platform upgrade.',
        points: [
            'For the customer it is one normal chat inside the app. The iframe is invisible, and every transfer is confirmed in a familiar form.',
            'The banking app stayed on React 17: no upgrade and no risk for the rest of the platform.',
            'The widget was deployed on its own, so it could be updated without a release of the banking app.',
            'When the platform moved to React 18 about four months later, I moved the chat into the app in a little over a week and deleted the iframe. The tool handlers and the message contract stayed. Only the transport changed, from postMessage to a direct call.',
        ],
    },
    contribution: [
        'Designed the architecture: a widget with no UI in a hidden iframe, plus a postMessage bridge.',
        'Built the widget on React 18 and the Vercel AI SDK, including the request and response layer for tool calls.',
        'Built most of the app side: the message service with origin checks, the handlers that answer the AI’s data requests, the chat UI and the transfer forms shown in the chat.',
        'Set up delivery of the widget to AWS with GitLab CI/CD.',
        'Covered the integration and the tool handlers with unit tests.',
        'Worked with the backend team, who built the AI middleware and its prompts.',
        'After the React 18 upgrade, moved the chat into the app and removed the iframe.',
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
