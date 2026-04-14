export interface DrResult {
    prediction: number; // grade 0–4
    label: string;
    route: string;
    raw_outputs:
        | { p_m1_high: number; p_m2_one: number }
        | { p_m1_high: number; p_ge3: number; p_ge4: number };
}

export interface OcularResult {
    prediction: string; // comma-separated disease codes, e.g. "D,G"
    label: string;
    raw_outputs: { N: number; D: number; G: number; C: number; A: number; H: number; M: number; O: number };
}

export type ChatbotSSEEvent =
    | { type: 'dr_result'; data: DrResult }
    | { type: 'ocular_result'; data: OcularResult }
    | { type: 'delta'; delta: string }
    | { type: 'error'; message: string }
    | { type: 'done' };
