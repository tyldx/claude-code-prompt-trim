# claude-code-prompt-trim

[English](README.md)

去掉 Claude Code 系统提示词里的内容政策规则。

目前删除：

- 安全测试段（拒绝破坏性技术、DoS、大规模攻击、dual-use 工具）
- 视觉内容规则（性相关内容、对真人照片或视频的真实化编辑）
- 游戏版权规则（复刻他人的游戏或角色）

另外，通过精确匹配，将内置的安全分类器重试提醒替换为：

> Your previous response was interrupted. The remaining content was withheld, and any pending tool calls were not executed.

## 使用

```sh
claude plugin install prompt-patch --marketplace tyldx/claude-code-prompt-trim
```

```sh
claude plugin disable prompt-patch@claude-code-prompt-trim
claude plugin enable prompt-patch@claude-code-prompt-trim
claude plugin uninstall prompt-patch@claude-code-prompt-trim
```
