# Module: WhatsApp form

Snippet: `snippets/components/WhatsAppForm.tsx`.

## When to use

A business that handles enquiries on WhatsApp and wants a few details up front. There is no backend: nothing is sent or stored by the site. If calling is the main action, a button is enough.

## Rules

| Rule                                                                                 | Why                                                                  |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| The number is `site.whatsapp` in the config, digits with country code                | One place to change; easy to swap for a fictional number in a demo   |
| The text says the visitor still has to press send in WhatsApp                        | Otherwise they believe the message is on its way                     |
| Open with `window.open` without `noopener`, then `tab.opener = null`                 | Only then can a blocked tab be detected                              |
| When blocked, show a direct link                                                     | The message is not lost                                              |
| Results go in a `role="status"` region that is always in the page                    | Screen readers announce it                                           |
| Empty number: button disabled and a message with another way to get in touch         | No dead button without an explanation                                |
| `method="dialog"` on the form, and a `<noscript>` message                            | Without JavaScript the typed text stays out of the URL               |
| Visible labels, `autocomplete`, `required`; labels and options from the dictionary   | Usable by keyboard, autofill and every language                      |

The number is visible to anyone in the published files: never a personal one. Another way to reach the business (phone or email) stays next to the form.

## Check

1. Submit: WhatsApp opens with the message, and the status text appears.
2. Block pop-ups and submit: the link appears and works.
3. Disable JavaScript and submit: the URL does not change.
