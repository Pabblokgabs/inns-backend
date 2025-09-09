import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({}, { timestamps: true });

export default Bookings = mongoose.model("Booking", bookingSchema);
