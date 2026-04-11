# Project Data Management

This folder contains the data for your portfolio projects.

## How to add a new project:

1. Open `src/data/projects.ts`.
2. Add a new object to the `projects` array.
3. Follow this structure:

```typescript
{
  id: 5, // Unique ID
  title: "My New Project",
  description: "A brief description of what you built.",
  url: "https://your-project-link.com",
  image: "https://your-image-url.com", // Or a local path like "/images/project.jpg"
  tags: ["React", "AI", "Design"] // Tags will be auto-formatted in the UI
}
```

## Tips:
- **Images:** You can use external URLs or place your images in the `/public` folder and reference them as `/my-image.jpg`.
- **Order:** The projects will appear in the order they are listed in the array.
- **Styling:** The UI automatically handles the 3D effects and layout. You just need to provide the data!
