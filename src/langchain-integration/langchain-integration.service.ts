import { Injectable } from '@nestjs/common';
import { TavilySearch } from '@langchain/tavily';
import { AIMessage, HumanMessage } from '@langchain/core/messages';
import { ConfigService } from '@nestjs/config';
import { createReactAgent, ToolNode } from '@langchain/langgraph/prebuilt';
import { ChatOpenAI } from '@langchain/openai';
import { MemorySaver, MessagesAnnotation } from '@langchain/langgraph';

@Injectable()
export class LangchainIntegrationService {
  private agent;

  constructor(private configService: ConfigService) {
    const tavilyApiKey = this.configService.get<string>('TAVILY_API_KEY');
    const tavilySearch = new TavilySearch({ maxResults: 3, tavilyApiKey });
    const tools = [tavilySearch];
    const toolNode = new ToolNode(tools);

    this.agent = createReactAgent({
      llm: new ChatOpenAI({ temperature: 0, model: 'gpt-4o-mini' }),
      tools: toolNode,
      checkpointSaver: new MemorySaver(),
    });
  }

  async initAgent() {
    const agentInitialHumanMessage = new HumanMessage(
      'what is the current weather in sf',
    );
    const agentFinalState = await this.agent.invoke(
      { messages: [agentInitialHumanMessage] },
      { configurable: { thread_id: '42' } },
    );

    console.log(
      agentFinalState.messages[agentFinalState.messages.length - 1].content,
    );

    const agentNextStateMessage = new HumanMessage('what about ny');
    const agentNextState = await this.agent.invoke(
      { messages: [agentNextStateMessage] },
      { configurable: { thread_id: '42' } },
    );

    console.log(
      agentNextState.messages[agentNextState.messages.length - 1].content,
    );
  }

  shouldContinue({ messages }: typeof MessagesAnnotation.State) {
    const lastMessage = messages[messages.length - 1] as AIMessage;

    // If the LLM makes a tool call, then we route to the "tools" node
    if (lastMessage.tool_calls?.length) return 'tools';

    // Otherwise, we stop (reply to the user) using the special "__end__" node
    return '__end__';
  }
}
