import mongoose from "mongoose";

const ownerSchema = new mongoose.Schema(
	{
		// Personal Info
		first_Name: {
			type: String,
			required: [true, "First name is required"],
			trim: true,
		},
		last_Name: {
			type: String,
			required: [true, "Last name is required"],
			trim: true,
		},
		user_Name: {
			type: String,
			required: [true, "Username is required"],
			trim: true,
			unique: true,
		},

		// Contact Info
		email: {
			type: String,
			required: [true, "Email is required"],
			unique: true,
			lowercase: true,
			trim: true,
		},
		phone_number: {
			type: String,
			required: [true, "Phone number is required"],
			trim: true,
		},

		// Identity Verification

		idDocumentUrl: {
			type: String,
			required: true,
			trim: true,
		},

		// Authentication
		password: {
			type: String,
			required: [true, "Password is required"],
			select: false,
		},
		role: {
			type: String,
			enum: ["owner"],
			default: "owner",
		},

		// 2FA (Two-Factor Authentication)
		is2FAEnabled: {
			type: Boolean,
			default: false,
		},
		twoFACode: {
			type: String,
			select: false,
		},

		// Profile
		profileImage: {
			type: String,
			default: "",
		},

		// Owned Spots
		ownedSpots: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "Spot",
			},
		],

		// Current Plan
		current_plan: {
			name: {
				type: String,
				enum: ["basic", "pro", "premium"],
				default: "basic",
			},
			status: {
				type: String,
				enum: ["active", "inactive"],
				default: "active",
			},
			billing_frequency: {
				type: String,
				enum: ["monthly", "yearly"],
				default: "monthly",
			},
			next_billing_date: Date,
		},
	},
	{ timestamps: true }
);

// Index for fast lookups
ownerSchema.index({ email: 1, userName: 1 });

const Owner = mongoose.model("Owner", ownerSchema);

export default Owner;
