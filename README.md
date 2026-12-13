# marooShatterFly

React portfolio checkout. `package.json` name is `portfolio` and the description is “Portfolio site for Hamish Williams”. Pages on disk: Home, Our Clients, Contact, 404. Same family of components as a photography portfolio (shaders, theme toggle, EmailJS dependency).

## Run

```bash
npm install
npm start
```

`npm run build` for production. `postbuild` is defined in `package.json`.

## Algorithm

1. The CRA entry loads routes for Home, Our Clients, and Contact.
2. Home renders the intro and client sections; shared UI (navbar, footer, theme, page transition) lives under `src/components`.
3. Theme preference is stored in the browser. Contact uses the EmailJS dependency already in `package.json`.
4. `puppeteer-script.js` and `functions/` are offline/serverless helpers, not the page router.

## Stack

- React, React Router, Sass
- Framer Motion, EmailJS
