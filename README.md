AgriPulse 🌱
Smart Farming. Smarter Future.

AgriPulse is a smart agriculture web application that brings farm management, IoT-style monitoring, AI-assisted agricultural tools, weather intelligence, crop recommendations, sustainability simulations, and agricultural resources into one interface.

The project is designed around practical farm workflows, with an initial focus on farms and agricultural resources in Odisha, India. It includes interactive demonstrations for selected smart-farming technologies. Real hardware and trained agricultural ML models are not connected in the current version unless separately configured.

Live application: https://agri-pulse-smart-farming.lovable.app
Table of Contents
- Overview
- Features
- Application Pages
- Technology Stack
- Getting Started
- Environment Variables
- Available Scripts
- Data and Demo Behaviour
- Current Limitations and Future Work
- Project Structure
- Testing
- Contributing
- Acknowledgements
- License
Overview
Agriculture increasingly benefits from connected sensors, data analysis, automation, and sustainable production methods. AgriPulse provides a unified interface for exploring these capabilities.

The application currently brings together:
- Farm and task management.
- Simulated smart irrigation, soil-health, and greenhouse controls.
- Crop image-analysis demonstrations and yield estimation tools.
- Soil-based crop recommendations and farm-profit calculations.
- Weather information and agricultural resource links.
- Robotics and sustainability demonstrations.
- A multilingual AI-assisted translator.
- An agricultural marketplace demonstration.
AgriPulse is intended as an extensible foundation. Its architecture can be expanded to connect physical IoT devices, production-grade machine-learning models, and verified agricultural data services.
Features
1. Farm Dashboard
- Farm overview and farm selector.
- Farm summary and agricultural indicators.
- Interactive charts and dashboard visualizations.
- Daily farm task overview.
- Notification panel with demonstration alerts.
2. Smart IoT Workspace
The Smart IoT area contains three workspaces:

Smart irrigation
- Soil-moisture value and configurable minimum/maximum thresholds.
- Manual pump controls.
- Automatic irrigation mode.
- Irrigation event history for the current session.
- Simulated tank and sensor indicators.
Soil health
- Soil pH classification.
- Nitrogen, phosphorus, and potassium (NPK) readings.
- Soil sample entry and history.
Greenhouse
- Temperature and humidity readings.
- Configurable temperature threshold.
- Automatic or manual fan control.
Hardware status: The current IoT workspace uses simulated readings and controls. It does not communicate with a physical ESP32, Arduino, LoRa network, pump, or sensor in this version.

3. AI Agriculture
- Crop image-analysis demonstration.
- Crop-yield estimation using entered agricultural parameters.
- Agricultural analysis interface for exploring crop conditions.
Model status: Image analysis and yield estimates should be treated as demonstrations, not as validated diagnoses or guaranteed harvest forecasts. A trained crop-disease model and a validated regional yield model require separate model development, deployment, and evaluation.

4. Crop Recommendations
- Soil-based crop recommendations.
- Crop suitability guidance using agricultural inputs.
- Fertilizer and soil-management guidance.
Recommendations are indicative and should be checked against local soil-test results and advice from qualified agricultural experts.
5. Farm Management
- Add and manage farm records.
- Manage farm tasks and due dates.
- Mark tasks as complete.
- Review cultivation profitability using the available calculator.
When signed in and correctly configured, farm and task records are stored through Supabase. Guest-mode records are maintained in the current application session and should not be considered permanent storage.
6. Weather Intelligence
- Weather information page.
- Forecast-oriented agricultural context.
- Weather-related information for farm planning.
Weather availability depends on the configured application services and API connectivity.
7. AgriBot Assistant
An agricultural guidance interface for asking farming-related questions and exploring practical recommendations.

AI-generated guidance should be independently verified, particularly before making decisions about crop treatment, pesticide use, irrigation, or fertilizer application.
8. Indian Language Translator
- Translation interface for English and Indian languages.
- AI Gateway integration.
- Language selection and translation workflow.
- Translation utility controls.
Machine translations can contain errors. Verify important agricultural, financial, and safety-related instructions before acting on them.
9. Robotics Demonstrations
The robotics area provides interfaces and simulations for exploring agricultural automation, including seeding, weeding, and cold-storage concepts.

These are demonstrations; the current project does not directly operate physical agricultural robots or machinery.
10. Sustainability Center
Demonstration modules cover:
- Biogas and farm-waste utilization.
- Hydroponics and aquaponics.
- Soil-moisture retention and hydrogel experiments.
These modules are intended to explain and explore sustainable agricultural concepts. They are not connected to physical digesters, water systems, or experimental equipment.
11. Marketplace and Agricultural Resources
- Demonstration agricultural product listings and browsing.
- Indian and Odisha agricultural resource links.
- Government scheme and educational resource discovery.
Marketplace listings are demonstrations and should not be interpreted as verified supplier offers or live inventory.
Application Pages
Page	Route	Purpose
Farm Overview	/	Main dashboard
Home / About	/home	AgriPulse introduction
Smart IoT	/smart-iot	Irrigation, soil health, greenhouse
AI Agriculture	/ai-agriculture	Image-analysis and yield demonstrations
Robotics	/robotics	Agricultural robotics simulations
Sustainability	/sustainability	Biogas, hydroponics, aquaponics, hydrogels
AgriBot	/agribot	Agricultural assistant
Translator	/translator	Indian language translation
Weather	/weather	Weather intelligence
Crop Recommendations	/recommendations	Crop and fertilizer guidance
Farm Management	/farm-management	Farms, tasks, and profitability
Marketplace	/marketplace	Agricultural product demonstration
Resources	/resources	Agricultural schemes and resources
Settings	/settings	Profile and authentication settings


Technology Stack
Area	Technologies
Frontend	React 19, TypeScript
Application framework	TanStack Start, TanStack Router
Build tool	Vite
Styling	Tailwind CSS 4, custom CSS
UI components	Radix UI, shadcn-style components
Icons	Lucide React
Charts	Recharts
Forms and validation	React Hook Form, Zod
Backend services	Supabase
Authentication and data	Supabase Auth, Supabase client
Database tooling	PostgreSQL, Drizzle ORM / Drizzle Kit
AI integration	Lovable AI Gateway
Testing	Vitest, Testing Library
Code quality	ESLint, Prettier


The repository includes a Bun lockfile. Bun is a convenient package manager for this project; npm can also be used.
Getting Started
Prerequisites
Install the following:
- Node.js (use a current version compatible with the installed Vite toolchain).
- npm, or Bun.
- A configured Supabase project for authentication and persistent farm/task records.
1. Clone the repository
git clone <your-repository-url>
cd AgriPulse-main
Replace <your-repository-url> with the URL of your Git repository.
2. Install dependencies
Using npm:
npm install
Or using Bun:
bun install
3. Configure environment variables
Create a .env file in the project root. Add the Supabase values for your own project:
SUPABASE_PROJECT_ID=your_supabase_project_id
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
SUPABASE_URL=https://your-project.supabase.co

VITE_SUPABASE_PROJECT_ID=your_supabase_project_id
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
VITE_SUPABASE_URL=https://your-project.supabase.co
Use the values from your Supabase project settings. Do not commit private credentials or secret keys to source control. Only use a publishable/appropriate client key in browser-exposed variables; never expose a Supabase service-role key in frontend code.

The application expects Supabase configuration when the Supabase client is initialized. Without valid configuration, authentication and database-backed features will not work.
4. Set up the database
The repository contains a Drizzle migration for the farm and farm-task tables:
drizzle/migrations/0000_agripulse_farms_and_tasks.sql
Apply the migration to the Supabase PostgreSQL database using your preferred database migration workflow. The migration creates:
- farms
- farm_tasks
Both tables use owner-scoped Row Level Security policies for authenticated users.

The Drizzle configuration uses LOVABLE_DB_MIGRATION_URL when running Drizzle Kit commands. Configure it locally if you intend to use Drizzle Kit directly:
LOVABLE_DB_MIGRATION_URL=your_database_connection_url
Keep database connection strings private and out of version control.
5. Start the development server
Using npm:
npm run dev
Or using Bun:
bun run dev
Open the local URL printed by Vite in your terminal.
6. Create a production build
npm run build
To preview the production build locally:
npm run preview
Environment Variables
Variable	Purpose
SUPABASE_PROJECT_ID	Supabase project identifier used by server-side configuration
SUPABASE_PUBLISHABLE_KEY	Supabase publishable key
SUPABASE_URL	Supabase project URL
VITE_SUPABASE_PROJECT_ID	Project identifier exposed to the Vite client build
VITE_SUPABASE_PUBLISHABLE_KEY	Publishable key exposed to the Vite client build
VITE_SUPABASE_URL	Supabase URL exposed to the Vite client build
LOVABLE_DB_MIGRATION_URL	Optional database connection URL for Drizzle Kit migrations


Do not publish .env files or credentials. Use your hosting provider's secret/environment-variable settings for deployments.
Available Scripts
Command	Description
npm run dev	Start the local development server
npm run build	Create a production build
npm run build:dev	Create a development-mode build
npm run preview	Preview the production build
npm run lint	Run ESLint
npm run format	Format project files with Prettier
npm run test	Run the test suite once
npm run test:watch	Run tests in watch mode


Data and Demo Behaviour
AgriPulse combines working application interactions with demonstration data and simulated technology modules.
Component	Current behaviour
Farm and task management	Guest session state; Supabase-backed records for authenticated users when configured
Irrigation	Interactive simulated moisture, thresholds, pump state, and session history
Soil health	Editable/demo readings and sample history
Greenhouse	Simulated temperature, humidity, and fan controls
Crop recommendations	Rule-based recommendations from entered parameters
Yield estimation	Illustrative calculation; not a validated production ML model
Crop image analysis	Demonstration workflow; not a certified crop diagnosis
Robotics	Simulation/interface only
Sustainability	Educational and interactive demonstrations
Marketplace	Demonstration listings
Translation	AI Gateway integration; availability depends on service configuration
Weather	Depends on the configured weather service/API


Always distinguish simulated or manually entered readings from measurements collected by real devices. Do not use demonstration outputs as the sole basis for high-impact farming decisions.
Current Limitations and Future Work
The project roadmap identifies the following work as future integration or verification tasks:
- Verify persistent farm/task behaviour with a configured and confirmed user account.
- Connect real IoT devices and sensor endpoints.
- Integrate trained and evaluated crop-disease computer-vision models.
- Integrate validated crop-yield prediction models using suitable regional datasets.
- Replace demonstration marketplace listings with verified products and supplier data.
Potential future enhancements include:
- ESP32/Arduino connectivity through MQTT or HTTP.
- LoRa sensor networks for remote plots.
- Live NPK, pH, moisture, and greenhouse sensors.
- Production-grade AI crop and pest detection.
- Satellite/drone crop-health analysis.
- Verified market-price and weather feeds.
- Voice-based multilingual agricultural assistance.
- Offline-first Progressive Web App support.
Project Structure
AgriPulse-main/
├── drizzle/
│   └── migrations/          # Database migrations
├── public/                  # Public static assets
├── src/
│   ├── assets/              # Images and visual assets
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── dashboard.tsx
│   │   ├── farm-context.tsx
│   │   ├── farm-shell.tsx
│   │   ├── farm-tools.tsx
│   │   ├── smart-iot-workspace.tsx
│   │   └── translator.tsx
│   ├── integrations/
│   │   └── supabase/        # Supabase client and auth integration
│   ├── lib/                 # Agricultural logic and utilities
│   ├── routes/              # TanStack file-based routes
│   ├── test/                # Automated tests
│   ├── router.tsx
│   └── styles.css
├── drizzle.config.ts
├── package.json
├── roadmap.md
└── README.md
Testing
Run the automated tests with:
npm run test
Run lint checks with:
npm run lint
The repository includes tests covering agricultural utility logic, routing, climate/irrigation behaviour, and translation-related functionality.
Contributing
Contributions and suggestions are welcome.
1. Fork the repository.
2. Create a feature branch:
   git checkout -b feature/your-feature-name
3. Make your changes and add or update tests where appropriate.
4. Run the test suite and lint checks.
5. Commit your changes:
   git commit -m "Add: your feature description"
6. Push your branch and open a pull request.
For substantial changes, describe the problem being solved, the proposed implementation, and any new environment variables or external services required.
Acknowledgements
- Lovable for the original project development workflow.
- Supabase for backend services, authentication, and database capabilities.
- The open-source React, TanStack, Tailwind CSS, Radix UI, and Recharts communities.
License
No license is specified in the repository at the time this README was prepared. Unless a license is added, the project should not be assumed to be available for unrestricted reuse, redistribution, or commercial use.
