import mongoose from "mongoose";

const specialOfferSchema = new mongoose.Schema(
	{
		spotId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Spot",
		},
		title: {
			type: String,
			required: true,
		},
		dayTime: {
			day: {
				type: String,
				required: true,
			},
			time: {
				type: String,
				required: true,
			},
		},
		offer: {
			type: String,
			required: true,
		},
	},
	{ timestamps: true }
);

export default SpecialOffer = mongoose.model(
	"SpecialOffer",
	specialOfferSchema
);
