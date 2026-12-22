
# Changelog

All notable changes to the **Circe's Potion** (formerly Pop Block Blitz) project will be documented in this file.

## [1.3.0] - 2024-05-25
### Changed
- **Total Refactor**: Reimagined the game as "Circe's Potion".
- **Core Gameplay**: Shifted from Match-2 "pop" mechanics to a "Falling Potion" steering puzzle.
- **Narrative Theme**: New mythological aesthetic (Pigs, Potion Droplets, Ethereal UI).
- **Controls**: Implemented horizontal steering via swipe (mobile) and mouse drag (desktop).

### Added
- **Difficulty Selection**: Manual level override added to the Game Over screen.
- **Settings Refinement**: Moved Sound Effects toggle into the Settings Modal.
- **Visuals**: Added "Back to Humanity" effects and semi-transparent targeted states for entities.

## [1.2.5] - 2024-05-25
### Fixed
- **Build Pipeline**: Refactored `build-archives.js` to lazily load the `archiver` module, preventing "Module not found" errors.
- **Dependencies**: Moved `archiver` to core dependencies for reliable build environments.
- **Git Hygiene**: Added `.gitignore` to exclude `archives/` and `vk-hosting-config.json`.

## [1.2.4] - 2024-05-25
### Added
- **Swipe Gestures**: Implemented touch-screen swipe gestures for board rotation/steering.
- **Responsive Handling**: Optimized touch interaction with displacement thresholds to prevent accidental inputs.

## [1.2.3] - 2024-05-25
### Added
- **VK Deployment**: Added `npm run deploy:vk` script and `docs/vk-deployment.md` guide.
- **Improved Workflow**: Integrated versioned ZIP creation into the deployment process.

## [1.2.0] - 2024-05-25
### Added
- **Adaptive AI Master**: Integrated Genkit-powered Dynamic Difficulty Adjustment (DDA).
- **AI Feedback**: Real-time reasoning from the AI Master is now displayed in the HUD.

## [1.1.0] - 2024-05-25
### Added
- **Distribution Scripts**: Added specialized build commands for Yandex Games, VK Games, and Sber Devices.
- **Localization**: Added full English and Russian translation support.

## [1.0.0] - 2024-05-25
### Added
- **Core Release**: Initial release of the satisfying hypercasual puzzle framework.
