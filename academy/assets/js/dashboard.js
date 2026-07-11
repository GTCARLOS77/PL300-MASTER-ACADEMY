/* ==========================================
   DASHBOARD
========================================== */

const Dashboard = {

	totalLessons: 200,

	update() {

		const data = Storage.load();

		let completed = 0;

		Object.values(data).forEach(module => {

			completed += Object.keys(module).length;

		});

		const percentage = Math.round((completed / this.totalLessons) * 100);

		this.updateCounter("dashboard-progress", percentage + "%");
		this.updateCounter("dashboard-lessons", completed);

	},

	updateCounter(id, value) {

		const element = document.getElementById(id);

		if (element) {

			element.textContent = value;

		}

	}

};

document.addEventListener("DOMContentLoaded", () => {

	Dashboard.update();

});
