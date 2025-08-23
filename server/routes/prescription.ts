import { Router } from "express";
import prisma from "../prisma";

const router = Router();

router.get("/:id", async (req, res) => {
    try {
        const prescription = await prisma.prescription.findUnique({
            where: { id: Number(req.params.id) },
            include: { medicines: true },
        });
        if (!prescription) return res.status(404).json({ error: "Prescription not found" });

        res.json({ success: true, prescription });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Failed to fetch prescription" });
    }
});

export default router;
