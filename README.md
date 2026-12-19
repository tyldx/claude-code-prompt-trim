# claude-code-prompt-trim

[中文](README.zh-CN.md)

Remove content-policy rules in Claude Code's system prompt.

It currently removes:

- the security-testing paragraph (refusing destructive techniques, DoS, mass targeting, dual-use tools)
- the visual-content rule (sexual content, realistic edits of a real person's photo or video)
- the game-copyright rules (recreating someone else's game or characters)

It also replaces the exact built-in safety-classifier retry note with:

> Your previous response was interrupted. The remaining content was withheld, and any pending tool calls were not executed.

## Usage

```sh
claude plugin install prompt-patch --marketplace tyldx/claude-code-prompt-trim
```

```sh
claude plugin disable prompt-patch@claude-code-prompt-trim
claude plugin enable prompt-patch@claude-code-prompt-trim
claude plugin uninstall prompt-patch@claude-code-prompt-trim
```
