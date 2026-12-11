<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/3149fe0d-4e16-400f-8862-92839a7ecf6f

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Changes in this version
- Fresh start: demo ponds left in the browser by earlier builds are removed once on the first load. A new visitor always starts with no ponds. Sample ponds only appear after tapping "Load sample ponds" in Profile.
- Bolder look: Space Grotesk headings, crisper panels (18px radius, teal hairline border), solid teal primary buttons, rounded-square "+" button.
