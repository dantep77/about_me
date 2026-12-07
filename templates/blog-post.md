---
# Copy this file to src/blog/posts/<your-slug>.md
# The filename becomes the URL: src/blog/posts/my-post.md -> /blog/my-post/
# This folder is outside src/, so this template is never published.
title: Your post title
date: 2026-01-01 # YYYY-MM-DD; sets ordering and the date shown on the post
description: One sentence shown on the blog index and in link previews.
---

<!--
  HTML comments like this one don't show on the page, but they do end up in the
  page source. Delete them before publishing.

  Shape that works: problem -> what you tried -> what broke -> the fix -> the result (with numbers).
  Aim for 600-1,000 words. Keep employer specifics (internal systems, data, screenshots) out.
-->

Open with the problem in two or three sentences. What were you trying to do, and why did it matter?

## The problem

Give the context a reader needs. What did it look like before? What was slow, broken, or annoying?

## What I tried

The first approach, and why it didn't work. Readers learn the most from this section.

## The fix

What actually worked. Show the important part of the code:

```python
# Keep snippets short: just the lines that matter.
```

<!--
  If a code sample contains double curly braces or curly-brace-percent tags,
  wrap the code block in raw tags so the site build doesn't try to process it:

  {% raw %}
  ```njk
  {{ example }}
  ```
  {% endraw %}
-->

![Describe what the image shows, not just "screenshot"](/assets/blog/your-image.png)

<!-- Put images in src/assets/blog/. Every image needs real alt text. -->

## The result

What changed, with numbers if you have them (faster, smaller, fewer bugs, etc.).

## What I'd do differently

Optional, but honest reflection reads well.
