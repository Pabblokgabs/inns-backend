import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
	{
		email: {
			type: String,
			required: true,
			unique: true,
		},
		user_name: {
			type: String,
			required: true,
		},
		phone_number: {
			type: String,
			default: "",
		},
		date_of_birth: {
			type: String,
			required: true,
		},
		password: {
			type: String,
			required: true,
		},
		profileImage: {
			type: String,
			default: "",
		},
		gender: {
			type: String,
			required: true,
			enum: ["male", "female", "not_to_say"],
		},
		city: {
			type: String,
			default: "",
		},
		loyalty_points: {
			type: String,
			default: 0,
		},
		preferences: [
			{
				type: String,
			},
		],
		role: {
			type: String,
			enum: ["user", "Manager", "Admin", "Support Staff", "Event Host"],
			default: "user",
		},
		isRoleForWhatSpot: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Spot",
		},
		following: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "Spot",
				default: [],
			},
		],
		favorite: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "event",
				default: [],
			},
		],
		joined: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "event",
				default: [],
			},
		],
		isNotification: {
			type: Boolean,
			default: true,
		},
		isFavouriteNotification: {
			type: Boolean,
			default: true,
		},
		isNearByEventsNotification: {
			type: Boolean,
			default: true,
		},
		isNearBySpotNotification: {
			type: Boolean,
			default: true,
		},
		isOverAllNotification: {
			type: Boolean,
			default: true,
		},
	},
	{ timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
