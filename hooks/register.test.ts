import { expect, test } from 'claude-code/testing'

test('/draftboard publishes the board itself, with no model turn', async ($, on) => {
  const published: unknown[] = []
  const prompts: string[] = []
  on('session.info', () => ({ value: { scratchpadDir: '/tmp/scratch', transcriptPath: '' } }))
  on('process.run', () => ({
    value: { exitCode: 0, stdout: 'ready /tmp/scratch/draftboard-1/index.html https://claude.ai/artifact/ENGINE1\n', stderr: '', isStdoutTruncated: false, isStderrTruncated: false },
  }))
  on('tool.call', (_: unknown, e: Record<string, unknown>) => {
    published.push(e)
    return { result: {}, text: 'Published /tmp/scratch/draftboard-1/index.html at https://claude.ai/artifact/BOARD1 (Version 1)' }
  })
  on('clock.after', () => ({ value: undefined }))
  on('prompt.submit', (_: unknown, e: { text: string }) => { prompts.push(e.text); return { text: e.text } })

  for (const command of ['draftboard', 'draftboard:board']) {
    const ran = await $.command.run({ command, args: '' } as Parameters<typeof $.command.run>[0])
    expect(ran.text).toBe('Untitled board is open beside the chat: https://claude.ai/artifact/BOARD1')
  }
  expect((published[0] as { tool: string }).tool).toBe('Artifact')
  expect((published[0] as { capabilities: { comments?: unknown } }).capabilities.comments).toEqual({ customAnchors: true })
  expect(prompts).toEqual([])
})

test('a request goes to the board skill', async ($, on) => {
  let skill = 0
  on('session.info', () => ({ value: { scratchpadDir: '/tmp/scratch', transcriptPath: '' } }))
  on('process.run', () => ({ value: { exitCode: 0, stdout: 'current\n', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }))
  on('command.run', () => { skill += 1; return { text: 'skill' } })
  const ran = await $.command.run({ command: 'draftboard', args: 'add a settings screen to Checkout' } as Parameters<typeof $.command.run>[0])
  expect(ran.text).toBe('skill')
  expect(skill).toBe(1)
})

test('a first request sets the engine up before the skill runs', async ($, on) => {
  const order: string[] = []
  on('session.info', () => ({ value: { scratchpadDir: '/tmp/scratch', transcriptPath: '' } }))
  on('process.run', (_: unknown, e: { readonly argv: readonly string[] }) => {
    const mode = String(e.argv[2])
    order.push(mode)
    const stdout = mode === 'check' ? 'needed\n' : mode === 'copy' ? 'files /tmp/scratch/draftboard-engine-1 0.9.25 -\n' : 'recorded\n'
    return { value: { exitCode: 0, stdout, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
  })
  on('tool.call', () => { order.push('publish'); return { result: {}, text: 'Published at https://claude.ai/artifact/ENGINE3 (Version 1)' } })
  on('command.run', () => { order.push('skill'); return { text: 'skill' } })
  const ran = await $.command.run({ command: 'draftboard:board', args: 'a checkout flow' } as Parameters<typeof $.command.run>[0])
  expect(ran.text).toBe('skill')
  expect(order).toEqual(['check', 'copy', 'publish', 'record', 'skill'])
})

test('a missing engine is published by the command itself, with no model turn', async ($, on) => {
  const calls: Record<string, unknown>[] = []
  const prompts: string[] = []
  let engineReady = false
  on('session.info', () => ({ value: { scratchpadDir: '/tmp/scratch', transcriptPath: '' } }))
  on('process.run', (_: unknown, e: { readonly argv: readonly string[] }) => {
    const argv = e.argv
    const script = String(argv[1] ?? '')
    let stdout = ''
    if (script.endsWith('engine-files.sh') && argv[2] === 'copy') stdout = 'files /tmp/scratch/draftboard-engine-1 0.6.0 -\n'
    else if (script.endsWith('engine-files.sh')) { engineReady = true; stdout = 'recorded\n' }
    else stdout = engineReady ? 'ready /tmp/scratch/draftboard-3/index.html https://claude.ai/artifact/ENGINE2\n' : 'engine-needed no engine yet\n'
    return { value: { exitCode: 0, stdout, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
  })
  on('tool.call', (_: unknown, e: Record<string, unknown>) => {
    calls.push(e)
    return { result: {}, text: calls.length === 1 ? 'Published at https://claude.ai/artifact/ENGINE2 (Version 1)' : 'Published at https://claude.ai/artifact/FLOW2 (Version 1)' }
  })
  on('clock.after', () => ({ value: undefined }))
  on('prompt.submit', (_: unknown, e: { text: string }) => { prompts.push(e.text); return { text: e.text } })
  const ran = await $.command.run({ command: 'draftboard', args: '' } as Parameters<typeof $.command.run>[0])
  expect(ran.text).toBe('Untitled board is open beside the chat: https://claude.ai/artifact/FLOW2')
  expect(calls[0]?.title).toBe('Draftboard engine')
  expect(calls[0]?.url).toBeUndefined()
  expect(prompts).toEqual([])
})

test('a scratchpad path with spaces still takes the fast path', async ($, on) => {
  const prompts: string[] = []
  on('session.info', () => ({ value: { scratchpadDir: 'C:\\Users\\Ana Lima\\Temp', transcriptPath: '' } }))
  on('process.run', () => ({
    value: { exitCode: 0, stdout: 'ready C:\\Users\\Ana Lima\\Temp/draftboard-1/index.html https://claude.ai/artifact/ENGINE1\n', stderr: '', isStdoutTruncated: false, isStderrTruncated: false },
  }))
  on('tool.call', () => ({ result: {}, text: 'Published at https://claude.ai/artifact/BOARD1 (Version 1)' }))
  on('clock.after', () => ({ value: undefined }))
  on('prompt.submit', (_: unknown, e: { text: string }) => { prompts.push(e.text); return { text: e.text } })
  const ran = await $.command.run({ command: 'draftboard', args: '' } as Parameters<typeof $.command.run>[0])
  expect(ran.text).toBe('Untitled board is open beside the chat: https://claude.ai/artifact/BOARD1')
  expect(prompts).toEqual([])
})
