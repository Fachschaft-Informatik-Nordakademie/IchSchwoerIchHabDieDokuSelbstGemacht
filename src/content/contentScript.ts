// filepath: c:\Users\engel\WebstormProjects\ISIHDDSG\src\content\contentScript.ts
import { getExtractionStrategy } from "./strategies/strategyFactory";
import { Payload, Turn } from "./types";

(function(){
    if ((window as any).__chatgpt_extractor_installed) return;
    (window as any).__chatgpt_extractor_installed = true;

    const strategy = getExtractionStrategy();

    if (!strategy) {
        return;
    }

    const btn = document.createElement('button');
    btn.innerText = 'Export Chat';
    Object.assign(btn.style, {
        position: 'fixed', right: '16px', bottom: '16px', zIndex: 999999,
        padding: '8px 12px', borderRadius: '8px', background: '#10a37f', color: 'white',
        border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
    });
    document.body.appendChild(btn);

    btn.addEventListener('click', ()=>{
        const extracted = strategy.extract();
        console.log('Extrahierte Chat-Elemente:', extracted);
        if (extracted && 'error' in extracted){
            alert('Keine Chat-Elemente gefunden.');
            return;
        }

        const payload: Payload = {
            meta: {
                title: document.title,
                url: location.href,
                timestamp: new Date().toISOString()
            },
            turns: extracted as Turn[]
        };

        const originalText = btn.innerText;
        btn.disabled = true;
        btn.innerText = 'Exportiere...';

        chrome.runtime.sendMessage({
            type: 'chat_export_payload',
            payload
        }, (response: { success: boolean; error?: string }) => {
            btn.disabled = false;
            btn.innerText = originalText;

            if (chrome.runtime.lastError) {
                console.error('Fehler beim Senden des Exports:', chrome.runtime.lastError);
                alert('Export fehlgeschlagen. Bitte versuche es erneut.');
                return;
            }

            if (!response || !response.success) {
                console.error('Export konnte nicht verarbeitet werden:', response);
                alert('Export konnte nicht verarbeitet werden.');
            }
        });
    });

    window.addEventListener('keydown', (e: KeyboardEvent)=>{
        if (e.altKey && e.key.toLowerCase()==='e') btn.click();
    });
})();
