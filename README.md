Türkçe: README.tr.md

# Webcini — Website Tech & Compliant Data Access Analyzer

**A portable skill for different AI tools that analyzes a website's technology and compliant data-access paths.**

Write `/webcini https://example.com` in an AI tool (or provide the URL together with this skill) to start the analysis. Webcini is designed to report visible technology hints, access conditions, uncertainties, and permitted data acquisition options.

> **Compliance note:** A Markdown skill file alone does not register a slash command in all AI tools. The command format and automatic loading depend on your tool's skill/command support and setup. If not supported, add the contents of `skills/webcini/SKILL.md` to the project instructions or paste it into the chat.

## What it does?

- Evaluates observable hints about frontend, CMS, server/CDN, and architecture.
- Examines static/dynamic content distinction and official API/sitemap and other public sources.
- Reports access restrictions such as login, CAPTCHA, rate limit, and terms of use.
- Presents findings with a confidence level (verified / likely / undetermined).
- Prepares a respectful analysis and data-acquisition roadmap that honors permissions and site conditions.

## Installation and usage

Skill file: [`skills/webcini/SKILL.md`](skills/webcini/SKILL.md)

1. Add this file to the skills/agents directory supported by your AI tool, or include it in the relevant project instructions.
2. Use the `/webcini https://example.com` command according to your tool. If the slash command is not supported, say "Analyze https://example.com using the Webcini skill."
3. An AI without browser/network access must state that it cannot perform live analysis and must clearly mark points that cannot be verified.

Skill folder paths vary by tool. Check your tool's current skill instructions before adding the file.

## Safe and responsible use

Webcini aims to analyze only publicly available and permitted information. Comply with `robots.txt`, terms of use, copyright, privacy, and rate limits. The skill does not provide instructions for bypassing CAPTCHA, anti-bot, authentication, or rate limit mechanisms. Where possible, use the official API or permission obtained from the site owner.

Technology detections cannot always be verified from the outside. The skill is designed not to present unverified backend/database details as if they were real.

## Contributing

You can open an issue for bug reports and improvement suggestions, and send pull requests. Help keep changes aligned with compliance, accuracy, and responsible use principles.

## Support

If this project is useful to you, support it by **starring** on GitHub: [⭐ Star Webcini on GitHub](https://github.com/ibrahimdogangayrimenkul/webcini/stargazers).

## License

MIT license. See the [`LICENSE`](LICENSE) file for details.
