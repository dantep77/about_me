---
title: Why I replaced my terminal-style portfolio
date: 2026-12-07
description: A little about why I overhauled my portfolio website.
---

I think it was in a middle school computer class that I created my first website. I handwrote HTML and inline CSS and came up with your typical ugly (but nostalgic) website of the 2000s. Unfortunately, this website has been lost to the aether.

Then, when I started my undergrad at NC State, I realized that I needed to have something online to show off to potential employers. This is when I created my first "professional" portfolio website. Looking back, this was an accessibility and practical nightmare. I don't remember much about what this website was like, and I can't look back on Git history since I wasn't using it then. I was deploying it by uploading files to an AWS S3 bucket. It was a hassle to keep up with, and it just became stale.

As I progressed through my CS coursework, I became more familiar with Git and realized this would be an easier way to deploy my website. So, I decided to move the website to this repo. I also took this opportunity to redo the site into something more interesting. I took inspiration from some Reddit posts that I saw and was impressed by. I hand-coded (with some assistance from ChatGPT) a terminal-style interface where a visitor could type a command and see relevant information. Although this version was extremely buggy, at least it was a little more interesting than a plain site. At the start of my Fall 2026 semester, I became familiar with Claude Code and used it to fix all of these bugs and make some minor improvements to my site. It remained in the same style, though.

<figure>
  <img src="/assets/blog/terminal-site.png" width="1280" height="720" alt="The old terminal-style site: white monospace text on a black background under a green header bar. A typed greeting lists my links and the available commands, followed by the output of the help command.">
  <figcaption>The terminal-style site. Visitors typed commands like <code>help</code> to find anything.</figcaption>
</figure>

That brings us to now, December 2026. This semester, I took some classes that have really formed my perspective on design and software engineering (Software Engineering &amp; HCI). One idea from HCI that stuck with me is to figure out the tasks people come to a site to do and design around those tasks. For my site, the tasks are pretty simple: find out who I am, see what I've worked on, grab my resume, or get in touch. I've realized that the point of my site is to let users and potential recruiters find information about me (hence the name of the repo, "about_me"). The old terminal-style version did not facilitate this, and I feel bad for any recruiters that had to sit through the typing animations on my old website.

<figure>
  <video controls muted loop playsinline data-autoplay preload="metadata" width="1280" height="360" poster="/assets/blog/terminal-intro-poster.jpg">
    <source src="/assets/blog/terminal-intro.mp4" type="video/mp4">
    <a href="/assets/blog/terminal-intro.mp4">Download the intro recording (MP4)</a>
  </video>
  <figcaption>The old welcome animation. It typed out four lines of text, and visitors had to wait 8.8 seconds before they could enter a command.</figcaption>
</figure>

For the current version, I took inspiration from one of my [professors' websites](https://doctorsensei.com), [Berkshire Hathaway's](https://www.berkshirehathaway.com), and [Craigslist](https://craigslist.org). I focused on making information easily findable and considering accessibility from the start. Every task from that list is now one click or one scroll from the homepage. Every page is automatically checked against WCAG 2.2 on every change, the site works just as well on a phone as on a desktop, and all of the text has a contrast ratio of at least 7:1 (WCAG only requires 4.5:1). I'm really happy with the end product, and I plan to keep this version for the foreseeable future.

<figure>
  <img src="/assets/blog/new-site.png" width="1280" height="720" alt="The new site: a centered serif header with my name, school, current role, and links to GitHub, LinkedIn, email, and my resume, followed by plain About and Experience sections on a white background.">
  <figcaption>The new site: name, role, and links up top, then everything else in plain sections.</figcaption>
</figure>
