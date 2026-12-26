import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
	selector: "web-privacy-policy",
	imports: [RouterLink],
	templateUrl: "./privacy-policy.page.html",
	styleUrl: "./privacy-policy.page.css",
})
export class PrivacyPolicyPage {
	readonly lastUpdated = "December 26, 2026";
}
