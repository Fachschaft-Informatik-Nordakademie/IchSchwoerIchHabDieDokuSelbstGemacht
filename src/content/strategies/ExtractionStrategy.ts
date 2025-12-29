import {Turn} from "../types";

export interface ExtractionStrategy {
    extract(): Turn[] | { error: string };
}


