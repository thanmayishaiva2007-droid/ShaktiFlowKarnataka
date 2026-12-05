# SHAKTIFLOW 🚌

### AI-Powered Demand Prediction and Intelligent Bus Allocation

Building a more responsive, data-driven public transportation network for Karnataka.

## Project Overview

ShaktiFlow is a public mobility decision-support prototype designed to help transport authorities understand passenger demand, identify overcrowding risks and plan intelligent bus allocation.

The platform uses published transportation statistics and interactive scenario-based analysis to demonstrate how data-driven insights can support better public transport planning.

## Key Features

- **Karnataka Mobility Dashboard:** Displays corporation-level public transport statistics.
- **Demand Prediction:** Allows users to explore passenger demand scenarios for different journey conditions.
- **Route Monitoring:** Provides a structured view of transport corporation operations.
- **Ridership Analytics:** Presents transportation statistics through visual insights.
- **Intelligent Action Center:** Demonstrates fleet planning and bus allocation workflows.
- **What-if Simulation:** Explores how changes in passenger demand and bus availability may affect allocation decisions.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Font Awesome
- Google Fonts

## Project Structure

- `index.html` – Landing page
- `dashboard.html` – Karnataka mobility dashboard
- `prediction.html` – Demand scenario calculator
- `routes.html` – Corporation monitoring
- `analytics.html` – Ridership analytics
- `action-center.html` – Fleet planning workflow
- `style.css` – Shared visual design
- `data.js` – Karnataka statistics

## Data Source

Government of Karnataka, Economic Survey 2025-26, Chapter 10, Tables 10.20 and 10.21.

The 2025-26 ridership figures are up to December 2025. The 2022-23 pre-Shakti baseline is estimated.

## System Workflow

1. Published transportation statistics are used as the initial data source.
2. The dashboard presents corporation-level mobility information.
3. Users explore demand scenarios through the prediction interface.
4. The platform demonstrates overcrowding analysis and alternative bus allocation scenarios.
5. The Action Center presents a conceptual fleet planning workflow.

## Important Limitations

The current prototype uses published corporation-level statistics. It does not connect to live GPS, route-level passenger counters, vehicle occupancy sensors or operational fleet availability.

The prediction page is a scenario calculator, not a trained machine-learning model.

Actual route-level forecasting and bus allocation require validated time-stamped passenger counts, route information, vehicle capacity, schedules and fleet availability.

## Future Enhancements

- Integration with live GPS and vehicle tracking systems.
- Real-time passenger occupancy monitoring.
- Machine-learning-based passenger demand forecasting.
- Route-level overcrowding prediction.
- Intelligent bus allocation and fleet optimization.
- Integration with transport corporation operational databases.

## How to Run

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.

## Project Status

Developed as an interactive public mobility decision-support prototype. The current implementation demonstrates the proposed workflow using published statistics and simulated scenarios.
