import type { Register } from 'claude-code'

const safe = (name: string) => name.replace(/[^\w.-]+/g, '_')

export const register: Register = on => {
  on('prompt.compose', async ($, e, next) => {
    const result = await next(e)
    if (e.traits.includes('analysis')) return result

    const body = e.traits.includes('lean') ? 'lean' : 'full'
    const mode = e.traits.includes('print') ? 'print' : 'interactive'
    const dir = `${$.plugin.root}/../dump/${safe(e.model)}-${body}-${mode}`

    await Promise.all([
      $.fs.write(
        `${dir}/index.json`,
        JSON.stringify(
          {
            model: e.model,
            promptModel: e.promptModel,
            traits: e.traits,
            sections: result.sections.map(s => ({
              id: s.id,
              scope: s.scope,
              chars: s.text.length,
            })),
          },
          null,
          2,
        ),
      ),
      ...result.sections.map((s, i) =>
        $.fs.write(
          `${dir}/${String(i).padStart(2, '0')}-${safe(s.id)}.md`,
          s.text,
        ),
      ),
    ])

    return result
  })

  on('tool.describe', async ($, e, next) => {
    const result = await next(e)
    if (!e.mcpServer) {
      await $.fs.write(
        `${$.plugin.root}/../dump/tools/${safe(e.tool)}.md`,
        result.description,
      )
    }

    return result
  })

  on('prompt.attachment', async ($, e, next) => {
    const result = await next(e)
    if (result.text !== null) {
      await $.fs.write(
        `${$.plugin.root}/../dump/attachments/${safe(e.type)}.md`,
        result.text,
      )
    }

    return result
  })
}
