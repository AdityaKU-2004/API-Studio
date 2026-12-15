import React, { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { AlertTriangle } from 'lucide-react';

interface MermaidDiagramProps {
  chart: string;
  isDark: boolean;
}

export const MermaidDiagram: React.FC<MermaidDiagramProps> = ({ chart, isDark }) => {
  const reactId = useId().replace(/[:]/g, '_');
  const [svgContent, setSvgContent] = useState<string>('');
  const [renderError, setRenderError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const uniqueId = `mermaid_${reactId}_${isDark ? 'dark' : 'light'}_${Date.now()}`;

    const renderChart = async () => {
      try {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: isDark ? 'dark' : 'default',
          themeVariables: isDark
            ? {
                background: '#0B1120',
                primaryColor: '#1E293B',
                primaryTextColor: '#F8FAFC',
                primaryBorderColor: '#3B82F6',
                lineColor: '#38BDF8',
                secondaryColor: '#0F172A',
                tertiaryColor: '#111827',
              }
            : {
                background: '#F8FAFC',
                primaryColor: '#EFF6FF',
                primaryTextColor: '#0F172A',
                primaryBorderColor: '#2563EB',
                lineColor: '#2563EB',
                secondaryColor: '#F1F5F9',
                tertiaryColor: '#FFFFFF',
              },
        });

        await mermaid.parse(chart);
        const { svg } = await mermaid.render(uniqueId, chart);
        if (!cancelled) {
          setSvgContent(svg);
          setRenderError(null);
        }
      } catch (err) {
        const orphanErrorNode = document.getElementById(`d${uniqueId}`);
        if (orphanErrorNode) {
          orphanErrorNode.remove();
        }
        if (!cancelled) {
          setSvgContent('');
          setRenderError(err instanceof Error ? err.message : 'Unable to render Mermaid diagram');
        }
      }
    };

    renderChart();
    return () => {
      cancelled = true;
      const orphanNode = document.getElementById(`d${uniqueId}`);
      if (orphanNode) {
        orphanNode.remove();
      }
    };
  }, [chart, isDark, reactId]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 dark:border-slate-800/90 bg-slate-50/80 dark:bg-[#0B1120] p-4 overflow-x-auto">
      {renderError ? (
        <div className="space-y-3" role="alert">
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-300/80 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <div>
              <div className="font-semibold">Mermaid diagram syntax error</div>
              <div className="mt-0.5 font-mono break-words">{renderError}</div>
            </div>
          </div>
          <pre className="text-xs font-mono text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
            {chart}
          </pre>
        </div>
      ) : svgContent ? (
        <div
          className="flex justify-center [&>svg]:max-w-full [&>svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: svgContent }}
        />
      ) : (
        <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
          Rendering architecture diagram...
        </div>
      )}
    </div>
  );
};
