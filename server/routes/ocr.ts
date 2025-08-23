import { Router } from "express";
import prisma from "../prisma";
import { parseMedicines } from "../helpers/parser";

const router = Router();

router.post("/", async (req, res) => {
    try {
        const { text } = req.body;

        // Parse medicines
        const medicines = parseMedicines(text);

        // Save prescription and medicines in DB
        const prescription = await prisma.prescription.create({
            data: {
                medicines: {
                    create: medicines
                }
            },
            include: { medicines: true },
        });

        res.json({ success: true, prescription });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});

export default router;
