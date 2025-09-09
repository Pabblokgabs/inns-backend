import Spot from "../models/spot.model";

export default protectedSpot = async (req, res, next) => {
	try {
		const { id: spotId } = req.params;
		let role = req.user.role !== "user";

		if (role) {
			const isStaffMember = await Spot.findOne({ staffMember: req.user._id });

			if (!isStaffMember)
				return res
					.status(401)
					.json({ message: "Unauthorized: owner right required" });

			next();
		} else {
			role = req.user.ownedSpots.find((x) => x === spotId);

			if (role) {
				next();
			} else {
				return res
					.status(401)
					.json({ message: "Unauthorized: owner right required" });
			}
		}
	} catch (error) {
		console.log("Error in protected spot middleware", error.message);
		return res.status(500).json({ error: "Internal Server Error" });
	}
};
