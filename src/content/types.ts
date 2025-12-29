export interface Turn {
    id: string | null;
    role: string;
    model: string;
    text: string;
    html: string;
    date: string;
}

export interface Payload {
    meta: {
        title: string;
        url: string;
        timestamp: string;
    };
    turns: Turn[];
}

