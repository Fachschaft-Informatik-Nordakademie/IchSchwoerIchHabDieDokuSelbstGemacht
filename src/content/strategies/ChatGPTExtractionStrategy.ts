import { ExtractionStrategy } from "./ExtractionStrategy";
import { Turn } from "../types";

export class ChatGPTExtractionStrategy implements ExtractionStrategy {
    private textOf(el: Element | null): string { return el ? (el as HTMLElement).innerText.trim() : ''; }
    private htmlOf(el: Element | null): string { return el ? (el as HTMLElement).innerHTML.trim() : ''; }

    extract(): Turn[] | { error: string } {
        const turns = Array.from(document.querySelectorAll(
            'article[data-turn-id], [data-testid^="conversation-turn-"], article[data-testid^="conversation-turn-"]'
        ));
        if (!turns.length) return {error: 'No chat turns found'};

        return turns.map((t: Element): Turn => {
            const turnId = t.getAttribute('data-turn-id') || t.getAttribute('data-message-id') || null;
            const author = (t.querySelector('[data-message-author-role]')||t).getAttribute('data-message-author-role') ||
                (t.getAttribute('data-turn')?.includes('assistant') ? 'assistant' : 'user');
            const md = t.querySelector('.markdown, .whitespace-pre-wrap, .text-message, .user-message-bubble-color');
            const text = md ? this.textOf(md) : this.textOf(t);
            const html = md ? this.htmlOf(md) : this.htmlOf(t);
            const model = t.getAttribute('data-message-model-slug') ||
                (t.querySelector('[data-message-model-slug]')?.getAttribute('data-message-model-slug')) ||
                'unknown';
            return {
                id: turnId,
                role: author || 'unknown',
                model,
                text,
                html,
                date: new Date().toISOString()
            };
        });
    }
}

