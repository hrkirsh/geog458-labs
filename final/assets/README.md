# Lab 7: Geo-Narrative

Start with the three files in `starter/`, or extract the distributed starter ZIP.
Keep `index.html`, `config.js`, and `style.css` together.

1. Write your own four-chapter story in `config.js`. Replace all prompts, choose
   appropriate views, add sources and an image with alt text, and insert your own
   public Mapbox token. Run `index.html` with VS Code Live Server.
2. Confirm the static stage: all cards scroll, but the map remains at the first view.
3. Copy `snippets/step2-activate.js` inside the existing map-load callback,
   between `// STEP 2 START` and `// STEP 2 END`. Reload: the first card is highlighted.
4. Copy `snippets/step3-observe.js` inside the SAME callback, between the Step 3
   markers. Reload: scrolling now changes the current chapter and moves the map.

The complete explanations and code blocks are in the Canvas lab page.
`optional-chapter-points.js` is an extension, not a required setup step.

## File roles

- `config.js`: story data and camera choices. Coordinates use `[longitude, latitude]`.
- `index.html`: build sections and run the map; insert Step 2 and Step 3 here.
- `style.css`: presentation, alignment, and responsive behavior.
- `snippets/`: exact code blocks supplied in the lab guide.
- `LICENSE.mapbox.txt`: license for the Mapbox template that inspired this adaptation.

The image paths are initially empty so the starter does not request missing images.
Create an `images/` folder and include any images you reference in your submission.
Descriptions and footer credits are plain text in this teaching version.

## Submission

Submit your final HTML, configuration, stylesheet, images, any extra data, and a short
reflection in one ZIP. Follow the four reflection questions and checks in the Canvas
guide. The assignment posting supplies the deadline and grading information.

References: https://github.com/mapbox/storytelling and
https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
