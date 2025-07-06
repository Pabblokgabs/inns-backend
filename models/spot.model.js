import mongoose from "mongoose";

const spotSchema = mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
		},
		short_description: {
			type: String,
			trim: true,
		},
		full_description: {
			type: String,
			trim: true,
		},
		city: {
			type: String,
			required: true,
			trim: true,
		},
		address: {
			type: String,
			required: true,
			trim: true,
		},
		modelType: {
			type: String,
			default: "spot",
		},
		business_number: {
			type: String,
			trim: true,
		},
		website: {
			type: String,
		},
		business_email: {
			type: String,
			trim: true,
		},
		ownerId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Owner",
			required: true,
		},
		plan: {
			type: String,
			enum: ["basic", "pro", "premium"],
			default: "basic",
		},
		isVerified: {
			type: Boolean,
			default: false,
		},
		isOnline: {
			type: Boolean,
			default: false,
		},
		cover_photo: {
			type: String,
			required: true,
		},
		promo_video: {
			type: String,
		},
		media: [
			{
				type: String,
			},
		],
		operationDayTime: [
			{
				days: {
					type: String,
					required: true,
				},
				time: {
					type: String,
					required: true,
				},
			},
		],
		rating: {
			type: Number,
			default: 0,
		},
		reviews: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "Review",
			},
		],
		location: {
			latitude: {
				type: Number,
				required: true,
			},
			longitude: {
				type: Number,
				required: true,
			},
		},
		spotType: [
			{
				type: String,
				required: true,
				enum: [
					"foodie",
					"wellness",
					"creative",
					"bar",
					"restaurant",
					"clubs",
					"religion",
					"sport",
				],
			},
		],
		features_and_amenities: [{ type: String }],
		tags: [{ type: String }],
		followers: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "User",
				default: [],
			},
		],
		social_media: [
			{
				platform: {
					type: String,
					enum: ["facebook", "tiktok", "x", "youtube", "instagram", "linkedin"],
				},
				url: String,
			},
		],
		preferredGender: {
			type: String,
			enum: ["female", "male", "any"],
		},
		preferredAge: {
			type: String,
			required: true,
		},
	},
	{ timestamps: true }
);

spotSchema.index({ location: "2dsphere" });

const Spot = mongoose.model("Spot", spotSchema);

export default Spot;
