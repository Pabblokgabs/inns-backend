import mongoose, { Schema } from "mongoose";

const eventSchema = mongoose.Schema({
	spotId: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Spot",
		required: true,
	},
	description: {
		type: String,
	},
	main_img: { type: String },
	media: [
		{
			type: String,
		},
	],
	name: {
		type: String,
		trim: true,
		required: true,
	},
	modelType: {
		type: String,
		required: true,
		default: "event",
	},
	date: {
		type: String,
		required: true,
	},
	start_time: {
		type: String,
		required: true,
	},
	end_time: {
		type: String,
		required: true,
	},
	entrance: {
		type: String,
		enum: ["free", "ticketed", "other"],
		default: "free",
	},
	the_includements: [{ type: String }],
	ticket_url: {
		type: String,
		trim: true,
	},
	entrance_others_info: { type: String },
	join: [
		{
			user: {
				type: mongoose.Schema.Types.ObjectId,
				ref: "User",
				default: [],
			},
		},
	],
	instructions: [
		{
			type: String,
		},
	],
	tags: [
		{
			type: String,
		},
	],
	facilities: [{ type: String }],
	event_assigment: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "user",
	},
	transportation_info: [{ title: String, description: String }],
	anouncement: [{ type: String }],
	inportant_info: [{ type: String }],
});

const Event = mongoose.model("Event", eventSchema);

export default Event;
