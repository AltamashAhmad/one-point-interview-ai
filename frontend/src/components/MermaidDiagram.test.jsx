import { describe, it, expect, vi } from 'vitest';

const initialize = vi.fn();
vi.mock('mermaid', () => ({ default: { initialize, render: vi.fn() } }));

describe('MermaidDiagram config', () => {
  it('renders AI-written diagrams with strict security, so javascript: links and click handlers are blocked', async () => {
    await import('./MermaidDiagram.jsx');
    expect(initialize).toHaveBeenCalledWith(expect.objectContaining({ securityLevel: 'strict', startOnLoad: false }));
  });
});
