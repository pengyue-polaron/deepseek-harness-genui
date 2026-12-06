import type { Context } from '@deepseek-ai/cordis'
import SystemPrompt from '@deepseek-ai/dsh-system-prompt'
import ToolRuntime from '@deepseek-ai/dsh-tools'
import { toolsUseBatchApi } from '../../src/runtime/tool-invocation.ts'

/** Mount the services that each Harness generation needs to dispatch tools. */
export async function loadToolRuntime(ctx: Context): Promise<void> {
  if ('setRoot' in ToolRuntime.prototype) {
    const moduleName = '@deepseek-ai/dsh-session-projection'
    await ctx.plugin((await import(moduleName)).default)
  }
  await ctx.plugin(SystemPrompt)
  await ctx.plugin(ToolRuntime)
  if (!toolsUseBatchApi(ctx.tools)) return
  const moduleName = 'setRoot' in ctx.tools
    ? '@deepseek-ai/dsh-tool-registry-native'
    : '@deepseek-ai/dsh-tool-executor-native'
  const executor = await import(moduleName) as Parameters<Context['plugin']>[0]
  await ctx.plugin(executor)
}
