import { Router, type IRouter } from "express";
import { db, contactsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  try {
    const { name, email, phone, message, businessType } = req.body;
    if (!name || !email || !message) {
      res.status(400).json({ success: false, message: "Name, email, and message are required." });
      return;
    }
    await db.insert(contactsTable).values({ name, email, phone: phone || null, message, businessType: businessType || null });
    res.json({ success: true, message: "Thank you! We'll be in touch shortly." });
  } catch (err) {
    req.log.error({ err }, "Contact submission error");
    res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
});

export default router;
