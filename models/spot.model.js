import mongoose from "mongoose";

const spotSchema = new mongoose.Schema(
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
		staffMember: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "User",
				refault: [],
			},
		],
		staffMemberPermission: {
			manager: [
				{
					enum: [
						"View Bookings",
						"View Calendar",
						"Reply to Messages",
						"View Followers",
						"Manage Bookings",
						"Manage Events",
						"Manage Staff",
						"View Analytics",
						"Process Payments",
						"Edit Spot Details",
					],
					default: [
						"Process Payments",
						"View Bookings",
						"Manage Bookings",
						"Manage Events",
					],
				},
			],
			Admin: [
				{
					enum: [
						"View Bookings",
						"View Calendar",
						"Reply to Messages",
						"View Followers",
						"Manage Bookings",
						"Manage Events",
						"Manage Staff",
						"View Analytics",
						"Process Payments",
						"Edit Spot Details",
					],
					default: ["View Analytics", "View Bookings", "View Calendar"],
				},
			],
			Support: [
				{
					enum: [
						"View Bookings",
						"View Calendar",
						"Reply to Messages",
						"View Followers",
						"Manage Bookings",
						"Manage Events",
						"Manage Staff",
						"View Analytics",
						"Process Payments",
						"Edit Spot Details",
					],
					default: ["Reply to Messages"],
				},
			],
			Event: [
				{
					enum: [
						"View Bookings",
						"View Calendar",
						"Reply to Messages",
						"View Followers",
						"Manage Bookings",
						"Manage Events",
						"Manage Staff",
						"View Analytics",
						"Process Payments",
						"Edit Spot Details",
					],
					default: ["Manage Events"],
				},
			],
		},
		isVerified: {
			type: Boolean,
			default: false,
		},
		isActive: {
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
		operation_time: [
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
		bookings: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "Booking",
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
		spot_type: [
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
		preferred_gender: {
			type: String,
			enum: ["female", "male", "any"],
		},
		preferred_age: {
			type: Number,
			required: true,
		},
		policies: {
			cancelation: { type: String, default: "N/A" },
			insurance: { type: Boolean, default: false },
			cleaning_fee: { type: number, default: 0 },
		},
		pricing: {
			base: String,
			minumum_deposit: String,
			deposit: { type: Number, default: 0 },
		},
		special_offer: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "SpecialOffer",
			},
		],
	},
	{ timestamps: true }
);

spotSchema.index({ location: "2dsphere" });

const Spot = mongoose.model("Spot", spotSchema);

export default Spot;
