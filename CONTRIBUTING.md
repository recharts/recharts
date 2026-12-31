# Contributing to Recharts

We'd love for you to contribute to our source code and to make Recharts even better than it is today!

If you want to know how to develop then check out the [DEVELOPING.md](/DEVELOPING.md).

## <a name="issues"></a>Issues and Bugs

### Where to Find Known Issues

We are using [GitHub Issues](https://github.com/recharts/recharts/issues) for all bugs and feature requests.

### Reporting New Issues

Before filing a new issue, search and see your problem doesn't already exist. If it does then please comment or vote on the original issue, don't fill a duplicate.

The best way to get your bug fixed is to provide a reduced test case. You can fork our example in [recharts.github.io](https://recharts.github.io/) to get a starting point. Also see [wiki/How-to-share-a-demo](https://github.com/recharts/recharts/wiki/How-to-share-a-demo).

## <a name="pr"></a>Pull Requests

**Working on your first Pull Request?** You can learn how from this _free_ series [How to Contribute to an Open Source Project on GitHub](https://app.egghead.io/playlists/how-to-contribute-to-an-open-source-project-on-github)

More details on how to develop and test are in [DEVELOPING.md](/DEVELOPING.md).

### How to get your PR merged faster

I first look at PRs that:

- All CI checks are green
- PR is marked as ready for review (not draft)
- All coderabbitai comments (if any) are addressed

You are free to create as many PRs as you like, and iterate in public. But if the checks are failing or coderabbitai has comments that you didn't reply to, your chances of merging are smaller.

I am not at all concerned about:

- Who is assigned to the issue: I see people asking "may I be assigned to work on this?" I don't care. Just send a PR.
- Age of the PR: I see people closing their pull requests because it's too old or because of inactivity. This is not necessary; just leave it open. Or comment on it, I will receive a notification.

## Documentation

We welcome changes to documentation!

We use `omnidoc` to auto-generate API documentation from TypeScript types and JSDoc comments. That means if you want to update the website, you need to go and make changes in the typescript files instead. Omnidoc will pull it from there.

- **Do not edit files in `www/src/docs/api/` or `storybook/stories/API/arg-types/` manually.** These files are auto-generated and ignored by git.
- To update documentation, update the TypeScript interfaces and JSDoc comments in the source code (`src/`).
- Run `npm run build` to regenerate the documentation files locally and verify your changes.

To observe what the website will look like, run:

```sh
npm run start -w www
```

## Examples

To show how a feature or use case works, add an example to the website in `www`.
[`.agents/skills/example/SKILL.md`](/.agents/skills/example/SKILL.md) explains how.

Please do not add new Storybook stories. Storybook is deprecated and will be removed.

## <a name="license"></a>License

By contributing to Recharts, you agree that your contributions will be licensed under its MIT license.
