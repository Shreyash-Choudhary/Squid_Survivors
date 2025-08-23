export interface Medicine {
    name: string;
    dose: string;
    frequency: string;
}

const NON_MEDICINE_KEYWORDS = ["phone", "date", "name", "id", "patient"];

export function parseMedicines(text: string): Medicine[] {
    const medicines: Medicine[] = [];
    const lines = text.split("\n").map(l => l.trim()).filter(Boolean);

    lines.forEach(line => {
        const cleanLine = line.replace(/[^a-zA-Z0-9\s\/\-\.\,]+/g, "");
        const lowerLine = cleanLine.toLowerCase();

        if (NON_MEDICINE_KEYWORDS.some(k => lowerLine.includes(k))) return;

        // Flexible regex: Name (words) + optional dose + optional frequency
        const match = cleanLine.match(
            /^([A-Za-z][A-Za-z\s\-]*)\s*([\d\.]*(?:mg|ml|g)?)?\s*([\d\-x\/\s]*.*)?$/i
        );

        if (match) {
            const name = match[1].trim();
            const dose = match[2]?.trim() || "";
            const frequency = match[3]?.trim() || "";

            // Only push if there is a name and at least dose or frequency
            if (name && (dose || frequency)) {
                medicines.push({ name, dose, frequency });
            }
        }
    });

    return medicines;
}
