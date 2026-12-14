<div align="center">
  <a href="https://www.LangUI.dev">
    <img src="./public/logo.png" alt="LangUI Logo">
  </a>
</div>

<h3 align="center">The perfect UI for your AI</h3>

<p align="center">
  <a href="https://github.com/ahmadbilaldev/langui/stargazers">
    <img src="https://img.shields.io/github/stars/ahmadbilaldev/langui?style=for-the-badge&label=%E2%98%85%20STAR%20US&color=%23000000" alt="GitHub Stars">
  </a>
  <a aria-label="License" href="https://github.com/ahmadbilaldev/langui/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge&color=%23000000" alt="License">
  </a>
  <a aria-label="Command Code" href="https://commandcode.ai">
    <img src="https://img.shields.io/badge/BUILT%20AT-Command%20Code-000000.svg?style=for-the-badge" alt="Command Code">
  </a>
</p>
<hr/>

[LangUI](https://www.langui.dev) is a set of beautifully designed components that you can copy and paste to build the UI for your AI app. Free. Customizable. Open Source.

[LangUI](https://www.LangUI.dev) is powered by Tailwind CSS with free components tailored for your AI projects. It offers a collection of beautiful, ready-to-use components to enhance the user interface of your AI applications, allowing you to focus on building the next best project while leaving the UI to LangUI.

> ⭐️ LangUI is Open Source and its 50+ components are completely free. Please star it to show your support!

![LangUI](./screenshots/1.png)

## Documentation

For documentation and components, visit [LangUI.dev](https://www.langui.dev/).

## Get Started

- LangUI components are ready-to-use, meaning you don't need to install or configure anything.

- Browse [LangUI.dev](https://www.langui.dev/) and select a component.

- Copy the desired component's code in HTML or JSX from the LangUI documentation.

- Paste the code into your project's HTML or React/Vue/Angular components. Done.

- **⌘ Build**: Pair the components with a coding agent like [Command Code](https://commandcode.ai) to wire them into your app.

## Install

Every component is also published as a static registry, so tools and coding agents can install it without copy-pasting. Component names look like `components-prompt-inputs-1`; the full list is at [langui.dev/r/index.json](https://www.langui.dev/r/index.json).

With the [shadcn CLI](https://ui.shadcn.com/docs/cli), which writes a React component to `components/langui/`:

```sh
npx shadcn@latest add https://www.langui.dev/r/components-prompt-inputs-1.json
```

With the LangUI CLI in this repo (not on npm yet), which needs no project setup:

```sh
node packages/cli/bin/langui.js list
node packages/cli/bin/langui.js add components-prompt-inputs-1           # React component (.jsx)
node packages/cli/bin/langui.js add components-prompt-inputs-1 --html    # raw HTML
node packages/cli/bin/langui.js add components-prompt-inputs-1 --out src/components
```

For LLMs and agents, [langui.dev/llms.txt](https://www.langui.dev/llms.txt) indexes every component with the URL of its HTML, and [llms-full.txt](https://www.langui.dev/llms-full.txt) includes the markup inline.

Components only need Tailwind CSS in your project. Dark mode uses Tailwind's `dark:` variant.

## Run locally

```sh
git clone https://github.com/ahmadbilaldev/langui.git
cd langui
yarn install
yarn dev
```

Requires Node.js 20.9 or later.

## Docker

```sh
docker build -t langui .
docker run -d -p 3000:3000 --name langui langui
```

Then open http://localhost:3000.

## Features

- **Copy & Paste Integration**: Zero installations or dependencies! Simply choose your desired component, copy, and paste it into your project.

- **Open Source & Free**: LangUI is MIT licensed, making it suitable for both personal and commercial projects. Feel free to contribute and support us by starring LangUI on GitHub.

- **Dark & Light Modes**: All LangUI components support light & dark modes and are carefully designed to look the best across both modes.

- **Fully Responsive**: LangUI components are responsive, ensuring they look fantastic on any screen size or device.

- **Easy Customization**: LangUI uses a two-color-only palette. The two color palette - slate and blue - allows for effortless customization into your brand's colors.

## Screenshots

![Components](./screenshots/2.png)

![Preview Component](./screenshots/3.png)

## Request a component

Have an idea for a new component? We'd love to hear from you! Simply head over to our [GitHub repository](https://github.com/ahmadbilaldev/langui) and submit your component request. Let's collaborate and cook up something spicy together!

## Contributing

Contributions to LangUI are highly welcome! Whether it's bug fixes, new components, or improvements, we appreciate your support in making this library better for the AI community. Please read our [contribution guidelines](CONTRIBUTING.md) to get started.

## License

LangUI is licensed under the [MIT License](LICENSE).

## Uses

- [Shades of Purple Theme](https://shadesofpurple.pro/) by [Ahmad Awais](https://ahmadawais.com/) for syntax highlighting

- [Tabler Icons](https://tabler-icons.io/)

## Authored By

Originally authored by [Ahmad Bilal](https://github.com/ahmadbilaldev) – Founding Engineer at [Command Code](https://commandcode.ai).

For questions, integrations, and other discussions, feel free to reach out. 

<a href="https://github.com/ahmadbilaldev" target="_blank">
<img src=https://img.shields.io/badge/github-%2324292e.svg?&style=for-the-badge&logo=github&logoColor=white alt=github style="margin-bottom: 5px;" />
</a>
<a href="https://linkedin.com/in/ahmadbilaldev" target="_blank">
<img src=https://img.shields.io/badge/linkedin-%231E77B5.svg?&style=for-the-badge&logo=linkedin&logoColor=white alt=linkedin style="margin-bottom: 5px;" />
</a>

---

Enjoy using LangUI to build stunning UIs for your AI projects.

🌟 If you find it helpful, don't forget to give it a star on GitHub! Stars are like little virtual hugs that keep us going! We appreciate every single one we receive.

For any queries or issues, feel free to open an [issue](https://github.com/ahmadbilaldev/langui/issues) on the repository.

Happy coding! 😊
