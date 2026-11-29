# 0xt4i Portfolio

Personal portfolio for Tai Huu Nguyen, DevOps Engineer. The site uses Moncy Yohannan’s [Portfolio Website](https://github.com/MoncyDev/Portfolio-Website) with permission, based on upstream revision `5dcb544`. See [LICENSE](LICENSE) for the upstream license.

Profile content comes from the supplied CV. [Certification Hub](https://0xt4i.github.io/certification-hub/) is the first project. The site uses the character included in the public source repository.

## Run locally

Use Node.js 24, npm and Git LFS.

```sh
git lfs pull
npm ci
npm run dev
```

Run `npm run build` and `npm run preview` to check the production build locally. The project uses the published GSAP plugins for ScrollSmoother and SplitText.

## Publish

GitHub Actions builds and deploys `dist/` from the `main` branch. Vite uses `base: "/"` for [0xt4i.github.io](https://0xt4i.github.io/).
