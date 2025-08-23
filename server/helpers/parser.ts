// server/helpers/parser.ts

// Define the Medicine type
export interface Medicine {
    name: string;
    dose: string;
    frequency: string;
}

/**
 * Parses prescription text into structured medicines
 * @param text OCR text from prescription
 * @returns Array of Medicine objects
 */
export function parseMedicines(text: string): Medicine[] {
    const medicines: Medicine[] = [];

    const lines = text
        .split("\n")
        .map(l => l.trim())
        .filter(Boolean);

    lines.forEach(line => {
        // Remove extra punctuation except '/' for frequencies like 1-0-1
        const cleanLine = line.replace(/[^a-zA-Z0-9\s\/\-]+/g, "");

        // Regex for medicine name (1+ words), dose, frequency
        const match = cleanLine.match(
            /^([A-Za-z\s]+?)\s+([\d\.]+(?:mg|ml|g)?)\s+([\d\-x\/]+)$/i
        );

        if (match) {
            medicines.push({
                name: match[1].trim(),      // Medicine name
                dose: match[2].trim(),      // Dose (e.g., 500mg)
                frequency: match[3].trim(), // Frequency (e.g., 1-0-1, 2x/day)
            });
        }
    });

    return medicines;
}
