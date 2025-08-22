import { Router } from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const router = Router();

// Simple parser for demonstration
function parseMedicines(text: string) {
    const regex = /([A-Za-z]+)\s+(\d+mg)\s+([a-z\s]+)/gi;
    const results = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
        results.push({
            name: match[1],
            dose: match[2],
            frequency: match[3].trim(),
        });
    }
    return results;
}

router.post("/", async (req, res) => {
    try {
        const { text } = req.body;
        const medicines = parseMedicines(text);
        const prescription = await prisma.prescription.create({
            data: {
                medicines: {
                    create: medicines,
                },
            },
            include: { medicines: true },
        });
        res.json({ success: true, prescription });
    } catch (err: any) {
        res.status(500).json({ success: false, error: err.message });
    }
});

export default router;