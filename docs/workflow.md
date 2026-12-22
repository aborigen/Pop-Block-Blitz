# Development Workflow

This guide outlines how to start and manage new features or "branches" of development in **Pop Block Blitz**.

## 1. Planning a New Feature
Before writing code, define the scope of your change:
- **Core Mechanics**: Changes to `src/lib/game-logic.ts`.
- **UI/UX**: Changes to components in `src/components/game/`.
- **AI/Genkit**: Changes to flows in `src/ai/flows/`.

## 2. Working with Branches (Git & GitHub)
If you move this project to a local Git environment or GitHub, use these commands to manage your work:

### Switching Branches on GitHub (Web)
1. Navigate to your repository page.
2. Click the **Branch** dropdown button (near the top left of the file browser).
3. Search for or select the branch name you wish to switch to.

### Switching Branches in Terminal
- **View all branches**: `git branch -a`
- **Switch to an existing branch**: `git checkout <branch-name>`
- **Create and switch to a new branch**: `git checkout -b <new-branch-name>`
- **Pull latest changes from a branch**: `git pull origin <branch-name>`

### Pushing to a Specific Branch
To send your local changes to a specific branch on GitHub:
- **Push to an existing branch**: `git push origin <branch-name>`
- **Push and set upstream (for new branches)**: `git push -u origin <branch-name>`
  - *Note: Using `-u` links your local branch to the remote one, allowing you to simply use `git push` in the future.*

## 3. Recommended Prototyping Workflow
Since this environment applies changes directly to your files:
1. **Request the Change**: Tell the AI partner what you want to build (e.g., "Add a daily challenge mode").
2. **Review the Plan**: The AI will provide an XML plan. Review the description to ensure it aligns with your vision.
3. **Verify Implementation**: Check the modified files to see how the logic was integrated.

## 4. Versioning & Tracking
- **Changelog**: Update `CHANGELOG.md` whenever you complete a significant feature.
- **Versions History**: Update `docs/versions-history.md` for major milestones.

## 5. Testing Genkit
If you are modifying AI logic:
1. Run `npm run genkit:dev` to open the Developer UI.
2. Test your flows in the browser to ensure the LLM responses are structured correctly before integrating them into the UI.

## 6. Deployment Previews
- Use `npm run build` to ensure the project compiles without TypeScript errors.
- Generate platform archives (e.g., `npm run build:vk`) to verify that SDK injection works as expected.

---
© 2024 Pop Block Blitz Studios
