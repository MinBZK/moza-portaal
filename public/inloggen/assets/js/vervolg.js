/**
 * vervolg.js
 *
 * Geen onderdeel van de DigiD-assets, maar een toevoeging van dit prototype.
 *
 * Rondt de DigiD-demo af op het vervolgpad dat de server heeft bepaald.
 */

(function () {
	"use strict";

	jQuery(function () {
		var form = document.querySelector("form.app_verification[data-vervolg]");
		if (!form) return;
		form.addEventListener("submit", function (e) {
			e.preventDefault();
			window.location.assign(form.dataset.vervolg);
		});
		form.querySelector('button[type="submit"]').disabled = false;

		var laatste = document.getElementById("app_verification_code_verification_code_field_3");
		if (!laatste) return;
		// Het DigiD-script groepeert de velden in een tweede fieldset zonder legend.
		var vakjes = laatste.parentElement;
		if (vakjes.tagName === "FIELDSET") {
			var div = document.createElement("div");
			div.append(...vakjes.childNodes);
			vakjes.replaceWith(div);
		}
		laatste.focus();
	});
})();
