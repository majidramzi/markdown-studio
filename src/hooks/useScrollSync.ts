import { useRef, useCallback, useState } from 'react';

export function useScrollSync() {
  const [isSyncEnabled, setIsSyncEnabled] = useState(true);
  const editorRef = useRef<HTMLTextAreaElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const isSyncing = useRef(false);

  const handleEditorScroll = useCallback(() => {
    if (!isSyncEnabled || isSyncing.current || !editorRef.current || !previewRef.current) return;

    isSyncing.current = true;
    const editor = editorRef.current;
    const preview = previewRef.current;

    const editorMax = editor.scrollHeight - editor.clientHeight;
    if (editorMax > 0) {
      const scrollRatio = editor.scrollTop / editorMax;
      const previewMax = preview.scrollHeight - preview.clientHeight;
      preview.scrollTop = scrollRatio * previewMax;
    }

    requestAnimationFrame(() => {
      isSyncing.current = false;
    });
  }, [isSyncEnabled]);

  const handlePreviewScroll = useCallback(() => {
    if (!isSyncEnabled || isSyncing.current || !editorRef.current || !previewRef.current) return;

    isSyncing.current = true;
    const editor = editorRef.current;
    const preview = previewRef.current;

    const previewMax = preview.scrollHeight - preview.clientHeight;
    if (previewMax > 0) {
      const scrollRatio = preview.scrollTop / previewMax;
      const editorMax = editor.scrollHeight - editor.clientHeight;
      editor.scrollTop = scrollRatio * editorMax;
    }

    requestAnimationFrame(() => {
      isSyncing.current = false;
    });
  }, [isSyncEnabled]);

  const toggleSync = useCallback(() => {
    setIsSyncEnabled((prev) => !prev);
  }, []);

  return {
    editorRef,
    previewRef,
    isSyncEnabled,
    toggleSync,
    handleEditorScroll,
    handlePreviewScroll,
  };
}
