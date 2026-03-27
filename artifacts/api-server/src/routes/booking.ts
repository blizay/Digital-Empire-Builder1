import { Router, type IRouter } from "express";
import { db, bookingsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.post("/booking", async (req, res) => {
  try {
    const { name, email, phone, date, time, service, message } = req.body;
    if (!name || !email || !date || !time) {
      res.status(400).json({ success: false, message: "Name, email, date, and time are required." });
      return;
    }
    await db.insert(bookingsTable).values({ name, email, phone: phone || null, date, time, service: service || null, message: message || null });
    res.json({ success: true, message: "Consultation booked! Christopher will confirm your appointment shortly." });
  } catch (err) {
    req.log.error({ err }, "Booking submission error");
    res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
});

router.get("/booking", async (req, res) => {
  try {
    const bookings = await db.select().from(bookingsTable).orderBy(desc(bookingsTable.createdAt));
    res.json(bookings);
  } catch (err) {
    req.log.error({ err }, "Booking list error");
    res.status(500).json([]);
  }
});

export default router;
