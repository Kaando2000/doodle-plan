import { DoodlePlanCard }   from './doodle-plan-card.js';
import { DoodlePlanEditor } from './doodle-plan-editor.js';

customElements.define('doodle-plan-card',   DoodlePlanCard);
customElements.define('doodle-plan-editor', DoodlePlanEditor);

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description: string;
      preview?: boolean;
    }>;
  }
}

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: 'doodle-plan-card',
  name: 'Doodle Plan',
  description: 'Interactive comic-pastel floorplan creator with HA entity binding',
  preview: true,
});
