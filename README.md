# cariad.engineering

Hello! 👋 This repository describes the [Hugo](https://gohugo.io/) templating and content for my blog at <https://cariad.engineering>.

## Principles

- **Accessibility**

  WCAG 2.2 AA accessibility isn't just a good idea; it leads every decision. [Builds that don't pass, don't get published](https://github.com/cariad/cariad.engineering/blob/main/.config/mise.toml#L17).

- **Readability**

  Content-first, with a mindful layout and typography. No distractions, no visual overload.

- **Human creativity**

  Claude helps with code and checks my drafts for mistakes, but the words, em-dashes, and disastrous punctuation are all mine.

  I'm here to have fun and express heartfelt opinions, not to manage a content farm.

## Writing

Read the [style guide](content/style-guide/_index.md) to answer common spelling questions and understand decisions.

## Running the blog locally

1. Install [mise](https://mise.jdx.dev/).

1. Clone this repository and install the project's tools:

   ```shell
   git clone git@github.com:cariad/cariad.engineering.git
   cd cariad.engineering
   mise install
   ```

To lint the source files and content:

```shell
mise run lint
```

To run the blog on `localhost`:

```shell
mise run serve
```

To build the blog to `./public`, which also validates its HTML and runs an accessibility check:

```shell
mise run build
```
