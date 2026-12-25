export enum Routes {
    'MAIN' = '/',
    'GOODOK' = 'goodok',
    'CLIENT_WORLD' = 'client_world',
    'GSM' = 'gsm',
    'CRM_SYSTEM' = 'crm_system',
    'AI_CHAT' = 'ai_chat',
    'D_BANKING' = 'digital_banking',
    'SPENDLY' = 'spendly',
    'TG_CHAT_BOT' = 'tg_chat_bot',
    'EVENT_RUTA' = 'event-ruta',
}

export const SOLUTIONS_ROUTE = 'solutions'

export const solutionPath = (slug: string) => `/${SOLUTIONS_ROUTE}/${slug}`
