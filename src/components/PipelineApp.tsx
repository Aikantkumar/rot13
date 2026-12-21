import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Link2,
  Moon,
  PanelLeft,
  Plus,
  RotateCcw,
  Search,
  Sun,
} from 'lucide-react';
import '../engine/encoders';
import type { BrickDirection, BrickSettings } from '../engine/Brick';
import { Chain } from '../engine/Chain';
import type { Encoder } from '../engine/Encoder';
import { Pipe, type PipeRunResult } from '../engine/Pipe';
import { createEncoder, listEncodersByCategory } from '../engine/registry';
import { Viewer, type ViewerFormat } from '../engine/Viewer';
import {
  clearPipeStorage,
  deserializePipeFromHash,
  loadPipeFromStorage,
  savePipeToStorage,
  serializePipeToHash,
  type SerializedPipeState,
} from '../store/pipeSerializer';
import type { PresetBrickConfig } from '../store/presets';
import { getLocalizedCategory, getLocalizedEncoderMeta } from '../i18n/encoders';
import type { Lang } from '../i18n/ui';
import { useTranslations } from '../i18n/utils';
import { ConnectorLayer, type ConnectorEdge } from './ConnectorLayer';
import { EncoderNode } from './EncoderNode';
import { InsertMenu } from './InsertMenu';
import { ViewerNode } from './ViewerNode';

export interface PipelineAppProps {
  presetSlug: string;
  initialInput: string;
  initialOutputFormat?: ViewerFormat;
  initialBricks: PresetBrickConfig[];
  directionOverride?: BrickDirection;
  lang?: Lang;
}

let idCounter = 1;
function nextBrickId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

function buildEncodersFromPreset(
  bricks: PresetBrickConfig[],
  directionOverride?: BrickDirection,
): Encoder[] {
  return bricks.map((b, idx) =>
    createEncoder(
      b.type,
      nextBrickId(`b${idx}`),
      b.settings,
      directionOverride ?? b.direction ?? 'encode',
    ),
  );
}

function buildEncodersFromSerialized(state: SerializedPipeState): Encoder[] {
  return state.bricks.map((b) => createEncoder(b.type, b.id, b.settings, b.direction));
}

export const PipelineApp: React.FC<PipelineAppProps> = ({
  presetSlug,
  initialInput,
  initialOutputFormat = 'text',
  initialBricks,
  directionOverride,
  lang = 'en',
}) => {
  const t = useTranslations(lang);
  const [inputFormat, setInputFormat] = useState<ViewerFormat>('text');
  const [outputFormat, setOutputFormat] = useState<ViewerFormat>(initialOutputFormat);
  const [encoders, setEncoders] = useState<Encoder[]>(() =>
    buildEncodersFromPreset(initialBricks, directionOverride),
  );
  const [inputText, setInputText] = useState<string>(initialInput);
  const [outputText, setOutputText] = useState<string>('');
  const [lastEditedSide, setLastEditedSide] = useState<'input' | 'output'>('input');
  const [runResult, setRunResult] = useState<PipeRunResult | null>(null);

  // UI state
  const [libraryOpen, setLibraryOpen] = useState<boolean>(false);
  const [insertModalIndex, setInsertModalIndex] = useState<number | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [pulseDirection, setPulseDirection] = useState<'forward' | 'backward' | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const panState = useRef<{ active: boolean; startX: number; scrollLeft: number }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  // Theme initialization
  useEffect(() => {
    const stored = localStorage.getItem('rot13_theme');
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const dark = stored ? stored === 'dark' : Boolean(prefersDark);
    setIsDark(dark);
    document.documentElement.classList.toggle('dark', dark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('rot13_theme', next ? 'dark' : 'light');
  };

  // Restore from URL hash first, then localStorage
  useEffect(() => {
    const fromHash = deserializePipeFromHash(window.location.hash);
    if (fromHash) {
      try {
        setInputFormat(fromHash.inputFormat);
        setOutputFormat(fromHash.outputFormat);
        setEncoders(buildEncodersFromSerialized(fromHash));
        setInputText(fromHash.inputText);
        setLastEditedSide('input');
        setHydrated(true);
        return;
      } catch {
        // Fall through if hash has invalid encoder
      }
    }

    const fromStorage = loadPipeFromStorage(presetSlug);
    if (fromStorage) {
      try {
        setInputFormat(fromStorage.inputFormat);
        setOutputFormat(fromStorage.outputFormat);
        setEncoders(buildEncodersFromSerialized(fromStorage));
        setInputText(fromStorage.inputText);
        setLastEditedSide('input');
        setHydrated(true);
        return;
      } catch {
        // Fall through
      }
    }

    setHydrated(true);
  }, [presetSlug]);

  // Ctrl/Cmd + K shortcut for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setInsertModalIndex(encoders.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [encoders.length]);

  // Execute pipe with 30ms debounce, respecting lastEditedSide
  useEffect(() => {
    const timer = setTimeout(() => {
      const pipe = new Pipe(
        new Viewer('viewer-input', 'input', inputFormat),
        encoders,
        new Viewer('viewer-output', 'output', outputFormat),
      );

      if (lastEditedSide === 'output' && pipe.isInvertible) {
        const res = pipe.runBackward(outputText);
        setRunResult(res);
        if (res.inputState.status === 'ok') {
          setInputText(res.inputText);
        }
        setPulseDirection('backward');
      } else {
        const res = pipe.runForward(inputText);
        setRunResult(res);
        if (res.outputState.status === 'ok') {
          setOutputText(res.outputText);
        } else if (res.outputState.status === 'waiting') {
          setOutputText('');
        }
        setPulseDirection('forward');
      }
    }, 30);

    return () => clearTimeout(timer);
  }, [inputText, outputText, inputFormat, outputFormat, encoders, lastEditedSide]);

  // Clear pulse animation after 650ms
  useEffect(() => {
    if (!pulseDirection) return;
    const t = setTimeout(() => setPulseDirection(null), 650);
    return () => clearTimeout(t);
  }, [pulseDirection]);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    const state: SerializedPipeState = {
      v: 1,
      inputFormat,
      outputFormat,
      inputText,
      bricks: encoders.map((e) => ({
        id: e.id,
        type: e.type,
        direction: e.direction,
        settings: e.settings,
      })),
    };
    savePipeToStorage(presetSlug, state);
  }, [hydrated, presetSlug, inputFormat, outputFormat, inputText, encoders]);

  const registerNodeRef = useCallback((nodeId: string, el: HTMLDivElement | null) => {
    if (el) {
      nodeRefs.current.set(nodeId, el);
    } else {
      nodeRefs.current.delete(nodeId);
    }
  }, []);

  const handleInsertEncoder = (encoderTypeId: string, atIndex: number) => {
    const newEnc = createEncoder(encoderTypeId, nextBrickId(encoderTypeId));
    setEncoders((prev) => {
      const next = [...prev];
      next.splice(atIndex, 0, newEnc);
      return next;
    });
    if (newEnc.meta.prefersBinaryOutput && outputFormat === 'text') {
      setOutputFormat('hex');
    }
    setLastEditedSide('input');
  };

  const handleUpdateSettings = (id: string, patch: Partial<BrickSettings>) => {
    setEncoders((prev) =>
      prev.map((enc) => {
        if (enc.id !== id) return enc;
        enc.updateSettings(patch);
        return enc;
      }),
    );
    // Trigger re-render by cloning array reference
    setEncoders((prev) => [...prev]);
    setLastEditedSide('input');
  };

  const handleChangeDirection = (id: string, direction: BrickDirection) => {
    const target = encoders.find((enc) => enc.id === id);
    if (!target || target.direction === direction) return;

    setEncoders((prev) =>
      prev.map((enc) => {
        if (enc.id !== id) return enc;
        enc.direction = direction;
        return enc;
      }),
    );

    if (outputText && runResult?.outputState.status === 'ok') {
      const prevInputFormat = inputFormat;
      const prevOutputFormat = outputFormat;
      setInputFormat(prevOutputFormat);
      setOutputFormat(prevInputFormat);
      setInputText(outputText);
    }

    setLastEditedSide('input');
  };

  const handleRemoveEncoder = (id: string) => {
    setEncoders((prev) => prev.filter((enc) => enc.id !== id));
    setLastEditedSide('input');
  };

  const handleMoveEncoder = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= encoders.length || fromIndex === toIndex) return;
    setEncoders((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
    setLastEditedSide('input');
  };

  const handleShare = async () => {
    const state: SerializedPipeState = {
      v: 1,
      inputFormat,
      outputFormat,
      inputText,
      bricks: encoders.map((e) => ({
        id: e.id,
        type: e.type,
        direction: e.direction,
        settings: e.settings,
      })),
    };
    const hash = serializePipeToHash(state);
    window.history.replaceState(null, '', hash);
    const fullUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(fullUrl);
      showToast(t('pipe.shareCopied'));
    } catch {
      showToast(t('pipe.shareUpdated'));
    }
  };

  const handleReset = () => {
    clearPipeStorage(presetSlug);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setInputFormat('text');
    setOutputFormat(initialOutputFormat);
    setEncoders(buildEncodersFromPreset(initialBricks, directionOverride));
    setInputText(initialInput);
    setLastEditedSide('input');
    showToast(t('pipe.resetDone'));
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t('pipe.copied'));
    } catch {
      showToast(t('pipe.copyError'));
    }
  };

  // Drag-to-pan on empty canvas background
  const onCanvasMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('.node-card, button, input, textarea, select')) return;
    const el = canvasRef.current;
    if (!el) return;
    panState.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft };
  };

  const onCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!panState.current.active || !canvasRef.current) return;
    const dx = e.clientX - panState.current.startX;
    canvasRef.current.scrollLeft = panState.current.scrollLeft - dx;
  };

  const endPan = () => {
    panState.current.active = false;
  };

  const categoryGroups = useMemo(() => listEncodersByCategory(), []);

  const inputChain = runResult?.inputChain ?? Chain.fromString(inputText);
  const outputChain = runResult?.outputChain ?? Chain.fromString(outputText);
  const isInvertible = runResult?.isInvertible ?? encoders.every((e) => e.invertible);

  const edges: ConnectorEdge[] = useMemo(() => {
    const orderedIds = ['viewer-input', ...encoders.map((e) => e.id), 'viewer-output'];
    const result: ConnectorEdge[] = [];
    for (let i = 0; i < orderedIds.length - 1; i++) {
      const fromId = orderedIds[i];
      const toId = orderedIds[i + 1];
      const fromStatus =
        fromId === 'viewer-input'
          ? (runResult?.inputState.status ?? 'ok')
          : (runResult?.encoderStates[fromId]?.status ?? 'ok');
      result.push({
        id: `${fromId}->${toId}`,
        fromNodeId: fromId,
        toNodeId: toId,
        insertIndex: i,
        fromStatus,
      });
    }
    return result;
  }, [encoders, runResult]);

  const layoutKey = `${encoders.map((e) => e.id).join(',')}:${libraryOpen}`;

  return (
    <div className="flex flex-col border-y border-[var(--border-card)] bg-[var(--bg-page)]">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLibraryOpen((o) => !o)}
            aria-label="Toggle tool library"
            aria-expanded={libraryOpen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-card-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <PanelLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('pipe.tools')}</span>
          </button>

          <button
            type="button"
            onClick={() => setInsertModalIndex(encoders.length)}
            aria-label="Search and insert tool (Ctrl+K)"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-page)] px-3 py-1.5 text-xs text-[var(--text-muted)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('pipe.searchCiphers')}</span>
            <kbd className="hidden rounded border border-[var(--border-card)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[10px] sm:inline">
              Ctrl K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            aria-label={t('pipe.share')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-card-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('pipe.share')}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label={t('pipe.reset')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('pipe.reset')}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t('pipe.lightMode') : t('pipe.darkMode')}
            className="inline-flex items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-1.5 text-[var(--text-primary)] hover:bg-[var(--bg-card-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Main Workspace: Optional Left Library + Pipeline Canvas */}
      <div className="relative flex min-h-[420px]">
        {libraryOpen && (
          <aside
            aria-label={t('pipe.toolLibrary')}
            className="w-64 shrink-0 overflow-y-auto border-r border-[var(--border-card)] bg-[var(--bg-card)] p-3"
          >
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {t('pipe.toolLibrary')}
            </div>
            <div className="space-y-4">
              {categoryGroups.map((group) => (
                <div key={group.category}>
                  <div className="mb-1.5 text-[11px] font-semibold text-[var(--text-muted)]">
                    {getLocalizedCategory(lang, group.category)}
                  </div>
                  <div className="space-y-1">
                    {group.encoders.map((enc) => {
                      const localEnc = getLocalizedEncoderMeta(lang, enc);
                      return (
                        <button
                          key={enc.id}
                          type="button"
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData('application/x-rot13-encoder', enc.id);
                          }}
                          onClick={() => handleInsertEncoder(enc.id, encoders.length)}
                          className="flex w-full items-center justify-between rounded-lg border border-transparent px-2.5 py-1.5 text-left text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-card)] hover:bg-[var(--bg-card-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          <span>{localEnc.name}</span>
                          <Plus className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Scrollable Pipeline Canvas */}
        <div
          ref={canvasRef}
          onMouseDown={onCanvasMouseDown}
          onMouseMove={onCanvasMouseMove}
          onMouseUp={endPan}
          onMouseLeave={endPan}
          onDragOver={(e) => {
            if (e.dataTransfer.types.includes('application/x-rot13-encoder')) {
              e.preventDefault();
            }
          }}
          onDrop={(e) => {
            const encoderId = e.dataTransfer.getData('application/x-rot13-encoder');
            if (encoderId) {
              e.preventDefault();
              handleInsertEncoder(encoderId, encoders.length);
            }
          }}
          className="pipeline-canvas-bg relative flex-1 overflow-x-auto select-none"
        >
          <div
            ref={innerRef}
            className="relative mx-auto flex min-w-full w-max flex-col items-center gap-12 p-6 select-text min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-14 min-[900px]:px-10 min-[900px]:py-10"
          >
            <ConnectorLayer
              containerRef={innerRef}
              nodeRefs={nodeRefs}
              edges={edges}
              hoveredNodeId={hoveredNodeId}
              pulseDirection={pulseDirection}
              layoutKey={layoutKey}
              onInsertAt={(idx) => setInsertModalIndex(idx)}
            />

            <ViewerNode
              role="input"
              nodeId="viewer-input"
              value={inputText}
              format={inputFormat}
              state={runResult?.inputState ?? { status: 'ok' }}
              byteCount={inputChain.byteLength}
              charCount={inputChain.charLength}
              onChangeValue={(val) => {
                setLastEditedSide('input');
                setInputText(val);
              }}
              onChangeFormat={(fmt) => {
                setLastEditedSide('input');
                setInputFormat(fmt);
              }}
              onCopy={handleCopy}
              onPaste={(val) => {
                setLastEditedSide('input');
                setInputText(val);
              }}
              onClear={() => {
                setLastEditedSide('input');
                setInputText('');
              }}
              onHoverChange={setHoveredNodeId}
              registerNodeRef={registerNodeRef}
              lang={lang}
            />

            {encoders.map((enc, index) => (
              <EncoderNode
                key={enc.id}
                encoder={enc}
                index={index}
                totalEncoders={encoders.length}
                state={runResult?.encoderStates[enc.id] ?? { status: 'ok' }}
                onUpdateSettings={handleUpdateSettings}
                onChangeDirection={handleChangeDirection}
                onRemove={handleRemoveEncoder}
                onMove={handleMoveEncoder}
                onDragStart={(idx) => setDragIndex(idx)}
                onDragOverIndex={(idx) => setDragOverIndex(idx)}
                onDropOnIndex={(idx) => {
                  if (dragIndex !== null && dragIndex !== idx) {
                    handleMoveEncoder(dragIndex, idx);
                  }
                  setDragIndex(null);
                  setDragOverIndex(null);
                }}
                isDragTarget={dragOverIndex === index && dragIndex !== index}
                onHoverChange={setHoveredNodeId}
                registerNodeRef={registerNodeRef}
                lang={lang}
              />
            ))}

            <ViewerNode
              role="output"
              nodeId="viewer-output"
              value={outputText}
              format={outputFormat}
              state={runResult?.outputState ?? { status: 'ok' }}
              readOnly={!isInvertible}
              byteCount={outputChain.byteLength}
              charCount={outputChain.charLength}
              onChangeValue={(val) => {
                if (!isInvertible) return;
                setLastEditedSide('output');
                setOutputText(val);
              }}
              onChangeFormat={(fmt) => {
                setLastEditedSide('input');
                setOutputFormat(fmt);
              }}
              onCopy={handleCopy}
              onPaste={(val) => {
                if (!isInvertible) return;
                setLastEditedSide('output');
                setOutputText(val);
              }}
              onClear={() => {
                if (!isInvertible) return;
                setLastEditedSide('output');
                setOutputText('');
              }}
              onHoverChange={setHoveredNodeId}
              registerNodeRef={registerNodeRef}
              lang={lang}
            />

            {/* End-of-chain '+' insert button */}
            <button
              type="button"
              onClick={() => setInsertModalIndex(encoders.length)}
              aria-label={t('pipe.appendEncoder')}
              title={t('pipe.appendEncoder')}
              className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-dashed border-[var(--connector-stroke)] bg-[var(--bg-card)] text-[var(--text-secondary)] shadow-xs transition-all hover:scale-105 hover:border-blue-600 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Insert / Command Palette Modal */}
      <InsertMenu
        isOpen={insertModalIndex !== null}
        onClose={() => setInsertModalIndex(null)}
        onSelect={(encoderId) => {
          handleInsertEncoder(encoderId, insertModalIndex ?? encoders.length);
        }}
        lang={lang}
      />

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 rounded-lg border border-black bg-black px-3.5 py-2 text-xs font-semibold text-white shadow-lg dark:border-white/20"
        >
          {toast}
        </div>
      )}
    </div>
  );
};
