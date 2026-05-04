import type { FloorplanData } from '../types/floorplan-types.js';

const MAX_HISTORY = 30;

export class HistoryManager {
  private _undoStack: FloorplanData[] = [];
  private _redoStack: FloorplanData[] = [];

  get canUndo(): boolean { return this._undoStack.length > 0; }
  get canRedo(): boolean { return this._redoStack.length > 0; }

  /** Call BEFORE applying a mutation; saves a snapshot of the pre-mutation state. */
  push(before: FloorplanData): void {
    this._undoStack.push(structuredClone(before));
    if (this._undoStack.length > MAX_HISTORY) {
      this._undoStack.shift();
    }
    this._redoStack = [];
  }

  undo(current: FloorplanData): FloorplanData | null {
    const prev = this._undoStack.pop();
    if (!prev) return null;
    this._redoStack.push(structuredClone(current));
    return prev;
  }

  redo(current: FloorplanData): FloorplanData | null {
    const next = this._redoStack.pop();
    if (!next) return null;
    this._undoStack.push(structuredClone(current));
    return next;
  }

  clear(): void {
    this._undoStack = [];
    this._redoStack = [];
  }
}
