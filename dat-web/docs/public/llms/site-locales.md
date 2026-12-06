# Site locales

`en`, `ko`, `ja`, `zh`, `de`, `fr`, `es`, `pt`, `ru`, `ar`, `hi`, `bn`, `ur`, `id`, `fa`, `mr`, `vi`, `te`, `ha`, `tr`, `sw`, `ta`, `th`, `it`.

Search matches locale codes and display names, ignoring case and combining marks. Korean initial-consonant queries work. Use arrows to move, Enter to select, and Escape to close. The selector displays `id` as Indonesia.

The language menu aligns to the navigation edge. Its search field stays in place while the results below scroll. Short result lists fit their contents.

The NABI Family section follows Projects in all 24 languages. It shows the localized names of NABI View, NABI Player, and NABI Screen and links to `https://lab.saro.me/{locale}/app/{slug}`, using `nabi-view`, `nabi-player`, and `nabi-screen` respectively.

Korean is the source. All 24 locales have the certificate and token specifications, ML-DSA key and signature sizes, the migration procedure, the browser demo, eight client guides and the CMS guide. Wire names, code identifiers and example commands are shared across languages.

All locales share a compact homepage with 14px body text. Section headings mark the demo, token fields and request flow. The generation panel follows the demo heading directly. All five demo panels remain visible and individually addressable by their existing anchors. In the header, the DAT icon and name link to the locale homepage. The documentation link opens the locale introduction, followed by a GitHub icon linking to the repository. The header also offers a light/dark switch. Light mode uses white surfaces, slate text and lightly tinted teal action buttons. Dark mode uses charcoal surfaces and muted blue actions.

The homepage introduces DAT as an access token format for stateless authentication. It mentions ML-DSA signatures (`#signatures`) and links to eight SDK quick-start examples (`#sdk`). The interactive “DAT System Flow” map shows the network overview, login, ordering, and certificate synchronization. Its title, controls, node labels, and captions use the current site language, and its colors follow the site's light or dark theme. Desktop layouts leave equal space to the left and right of the map. Stage captions anchor to the relevant server on desktop and mobile. Order caption pointers touch the top border of the order server. Mobile login pointers touch the bottom border of the authentication server. Both keep the active boxes and routes visible. On narrow screens, the user and gateway sit closer together, and login and order markers move more slowly so short hops are visible. Open the page with `?flow=off` to hide background traffic in the overview.

Below the map, the first link opens AI integration prompts (`/{locale}/ai-coding`) and the second opens the DAT introduction (`/{locale}/intro`). The links appear side by side on wide screens and stack in that order on mobile.

In all 24 languages, the AI guide explains how a Spring Boot service fetches verify-only certificates from a local DAT CMS backed by SQLite. The simple prompt covers basic authentication. The detailed prompt also covers anonymous requests, verification failures and certificate refresh. Each guide links to CMS setup instructions in the same language at `/{locale}/svc/docker-saro-lab-dat-cms`.

The certificate demo (`#demo`) displays certificate generation and import, token issuance and verification, and the byte converter together. The token field reference follows at `#tokens`. The request flow (`#flow`) explains how clients send the token on subsequent requests, as they would with JWT. In the demo and CMS configuration form, the question mark beside each ML-DSA option shows the localized post-quantum label on hover, focus, or activation.

In the generation form, “Certificate type” offers “Issue / verify” and “Verify only” in each locale. Verify-only certificates are available for ECDSA and ML-DSA.

The certificate note at `#signatures` appears beside the homepage introduction on wide screens and below the introductory sentence on narrow screens. Its title opens the localized ML-DSA profile and its reference links to the final NIST FIPS 204 publication.
