import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
	selector: "web-terms-and-conditions",
	imports: [RouterLink],
	templateUrl: "./terms-and-conditions.page.html",
	styleUrl: "./terms-and-conditions.page.css",
})
export class TermsAndConditionsPage {
	readonly lastUpdated = "December 26, 2026";
}
