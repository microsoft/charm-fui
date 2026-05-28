import { html } from '@open-wc/testing';
import './index.js';
import { FluentAiChatTests } from './ai-chat.test-harness.js';

new FluentAiChatTests().runTests(config => html`<fui-ai-chat ${config}></fui-ai-chat>`);
