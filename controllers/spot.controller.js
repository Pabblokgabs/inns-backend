import Spot from "../models/spot.model.js";
import Owner from "../models/owner.model.js";
import asyncWrapper from "../middleware/asyn.wrapper.js";

export const registerSpot = asyncWrapper(async (req, res) => {
	const {
		name,
		short_description,
		full_description,
		city,
		address,
		business_number,
		website,
		business_email,
		ownerId,
		cover_photo,
		promo_video,
		media,
		operation_time,
		location,
		spot_type,
		features_and_amenities,
		tags,
		social_media,
		preferred_gender,
		preferred_age,
		policies,
		pricing,
	} = req.body;

	if (!location.latitude || !location.longitude)
		return res.status(400).json({
			status: false,
			message: "Please enable the location to continue",
		});

	if (!name)
		return res.status(400).json({
			status: false,
			message: "Fill all required fields",
		});

	const owner = await Owner.findById(req.user._id);
	const ownerCurrentPlan = owner.current_plan.name;
	const numberOfSpotOwned = await Spot.find({ ownerId: req.user._id });

	let numberOfListings;

	if (ownerCurrentPlan === "basic") {
		numberOfListings = 1;
	} else if (ownerCurrentPlan === "pro") {
		numberOfListings = 3;
	} else if (ownerCurrentPlan === "premium") {
		numberOfListings = numberOfSpotOwned.length = 5;
	}

	if (numberOfSpotOwned.length == numberOfListings)
		return res.status(400).json({
			success: false,
			message:
				"Number of spots to list is reached please upgrade your plan to continue",
		});

	const newSpot = new Spot({
		name,
		short_description,
		full_description,
		city,
		address,
		business_number,
		website,
		business_email,
		ownerId: req.user._id,
		cover_photo,
		promo_video,
		media,
		operation_time,
		location,
		spot_type,
		features_and_amenities,
		tags,
		social_media,
		preferred_gender,
		preferred_age,
		policies,
		pricing,
	});

	if (newSpot) {
		await newSpot.save();
		owner.ownedSpots.push(newSpot._id);

		res.status(201).json({
			_id: newSpot._id,
		});
	} else {
		res.status(400).json({ error: "Invalid user data" });
	}
});

export const getOwnerSpots = asyncWrapper(async (req, res) => {
	const ownerId = req.res._id;

	const allSpots = await Spot.find({ ownerId: ownerId });

	if (allSpots.length < 1) {
		return res.status(200).json({
			success: true,
			data: allSpots,
			message: "You don't have a spot yet",
		});
	}

	if (allSpots.length > 0) {
		return res.status(200).json({
			success: true,
			data: allSpots,
		});
	}

	if (!allSpots) {
		return res
			.status(200)
			.json({ success: true, message: "You don't have a spot yet" });
	}
});

export const update = asyncWrapper(async (req, res) => {
	const {
		name,
		short_description,
		full_description,
		city,
		address,
		business_number,
		website,
		business_email,
		bookings,
		spot_type,
		features_and_amenities,
		tags,
		social_media,
		preferred_gender,
		preferred_age,
		policies,
		pricing,
	} = req.body;
	const { id } = req.params;

	const spot = await Spot.findById(id);

	if (!spot)
		return res.status(404).json({ success: false, message: "Spot not found" });
});

export const changePhotosMedia = asyncWrapper(async (req, res) => {
	const { cover_photo, promo_video, media } = req.body;
	const { id: spotId } = req.params;

	const spot = Spot.findById(spotId);

	if (!spot)
		return res.status(404).json({ success: false, message: "Spot not found" });
});

export const verifySpot = asyncWrapper(async (req, res) => {
	const {} = req.body;
	const { id: spotId } = req.params;

	const spot = Spot.findById(spotId);

	if (!spot)
		return res.status(404).json({ success: false, message: "Spot not found" });
});

export const changeOparationTime = asyncWrapper(async (req, res) => {
	const { operation_time } = req.body;
	const { id: spotId } = req.params;

	const spot = Spot.findById(spotId);

	if (!spot)
		return res.status(404).json({ success: false, message: "Spot not found" });
});

export const activeDeactivate = asyncWrapper(async (req, res) => {
	const { isActive } = req.body;
	const role = req.user.role;
	const { id: spotId } = req.params;

	const spot = Spot.findById(spotId);

	if (!spot)
		return res.status(404).json({ success: false, message: "Spot not found" });
	const rolePermission = spot.staffMemberPermission;

	spot.isActive = isActive || spot.isActive;

	spot.save();

	res.status(200).json({ success: true });
});
