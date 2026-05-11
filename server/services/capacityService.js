const User = require("../models/User");

const MS_PER_DAY = 24 * 60 * 60 * 1000;

async function resetCapacity() {
	try {
		const res = await User.updateMany(
			{ role: "engineer" },
			{ $set: { currentLoad: 0 } }
		);

		console.log(
			`Monthly capacity reset: matched=${res.matchedCount} modified=${res.modifiedCount}`
		);
	} catch (err) {
		console.error("Capacity reset failed:", err.message);
	}
}

function msUntilNextMonth() {
	const now = new Date();
	const year = now.getFullYear();
	const month = now.getMonth();

	// first day of next month at 00:00
	const next = new Date(year, month + 1, 1, 0, 0, 0, 0);
	return next.getTime() - now.getTime();
}

function scheduleMonthlyReset() {
	// initial delay until the start of next month
	const delay = msUntilNextMonth();

	console.log(`Scheduling monthly capacity reset in ${Math.round(delay / 1000)}s`);

	setTimeout(() => {
		// run first reset at next month start
		resetCapacity();

		// then schedule recurring resets every month (approx using 30/31-day average is tricky),
		// so schedule next run by computing msUntilNextMonth again each time
		const scheduleNext = () => {
			const d = msUntilNextMonth();
			setTimeout(() => {
				resetCapacity();
				scheduleNext();
			}, d);
		};

		scheduleNext();
	}, delay);
}

module.exports = {
	resetCapacity,
	scheduleMonthlyReset,
};
