import { ExtractionStrategy } from "./ExtractionStrategy";
import { ChatGPTExtractionStrategy } from "./ChatGPTExtractionStrategy";
import { GeminiExtractionStrategy } from "./GeminiExtractionStrategy";

const HOSTNAME_STRATEGY_MAP: { [key: string]: ExtractionStrategy } = {
    'chat.openai.com': new ChatGPTExtractionStrategy(),
    'chatgpt.com': new ChatGPTExtractionStrategy(),
    'gemini.google.com': new GeminiExtractionStrategy(),
}

export function getHostnames(): string[] {
    return Object.keys(HOSTNAME_STRATEGY_MAP);
}

export function getExtractionStrategy(): ExtractionStrategy | null {
    const hostname = window.location.hostname;
    for (const host in HOSTNAME_STRATEGY_MAP) {
        if (hostname.includes(host)) {
            return HOSTNAME_STRATEGY_MAP[host];
        }
    }
    return null;
}
