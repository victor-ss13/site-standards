# Before publishing

Run on the built site, ideally on the host's preview URL. Every box is checked or has a written reason.

## Contact and privacy

- [ ] The phone and WhatsApp numbers are the intended ones: the business's real number, or a fictional one (555-0100 to 555-0199 in North America) for a demo.
- [ ] Call and WhatsApp links tried on a real phone.
- [ ] No personal phone number, email or address in the code or in the git history.
- [ ] No personal or location metadata in any image.

## Content

- [ ] Text reviewed in every language.
- [ ] No **TO CONFIRM** left in `CREDITS.md`; every image has a source and license.
- [ ] Nothing invented; examples, illustrative and AI images are labeled ([honesty.md](honesty.md)). A demo says it is a demo.

## Behavior

- [ ] Tested on a real phone and on a desktop: links, buttons, form and keyboard navigation. On the phone, tap each button, see it respond, and check that its color does not stay stuck.
- [ ] 320 px with the font at 200%, JavaScript off and reduced motion ([accessibility.md](accessibility.md)).
- [ ] axe with no violation; Lighthouse accessibility 100.
- [ ] The link preview shows the right image and text in a chat app.
- [ ] A wrong URL shows the 404.

## Ownership and hosting

- [ ] Hosting account and domain are in the client's name, or the arrangement is agreed in writing.
- [ ] The hosting plan's terms allow commercial use. Some free tiers do not.
- [ ] `site.url` is the production address.
- [ ] The host is set up as in [hosting.md](hosting.md), and its curl check passes.

## Going public

- [ ] The owner approved the site.
- [ ] `preview` is `false`; the notice, `noindex`, `robots.txt` and sitemap are as in [seo.md](seo.md).
