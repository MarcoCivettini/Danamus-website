## MODIFIED Requirements

### Requirement: The pricing page shows the Free and Pro plans
The site SHALL have a pricing page at `/prezzi`, in Italian, showing two plans side by side: Free at €0 and Pro, whose price is not announced yet. Each plan SHALL show its name, its price or, when the plan has no price, the "In arrivo" label in place of the amount, and the list of what it includes. Plan names, prices and features SHALL come from one site configuration.

#### Scenario: Plans shown
- **WHEN** a visitor opens `/prezzi`
- **THEN** the page shows the Free plan at €0 with its feature list, and the Pro plan with "In arrivo" in place of a price and its feature list

#### Scenario: Price changes
- **WHEN** a price is set for the Pro plan in the site configuration
- **THEN** the pricing page shows that price without changes to the page code
