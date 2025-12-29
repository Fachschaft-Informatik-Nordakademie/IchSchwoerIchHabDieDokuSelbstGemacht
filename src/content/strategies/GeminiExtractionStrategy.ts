import { ExtractionStrategy } from "./ExtractionStrategy";
import { Turn } from "../types";

export class GeminiExtractionStrategy implements ExtractionStrategy {
    private textOf(el: Element | null): string { return el ? (el as HTMLElement).innerText.trim() : ''; }
    private htmlOf(el: Element | null): string { return el ? (el as HTMLElement).innerHTML.trim() : ''; }

    extract(): Turn[] | { error: string } {
        const turns = Array.from(document.querySelectorAll('user-query, .model-response-text'));
        if (!turns.length) return {error: 'No chat turns found'};

        return turns.map((t: Element, i: number): Turn => {
            const isAssistant = t.classList.contains('model-response-text');
            const role = isAssistant ? 'assistant' : 'user';

            const contentElement = t.querySelector('.markdown, .query-text');
            const text = this.textOf(contentElement);
            const html = this.htmlOf(contentElement);

            console.log('Extracted turn:', { role, text, html });

            return {
                id: `gemini-turn-${i}`,
                role: role,
                model: 'Gemini',
                text,
                html,
                date: new Date().toISOString()
            };
        });
    }
}
