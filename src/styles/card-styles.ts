import { css } from 'lit';

export const CARD_STYLES = css`
  :host {
    display: block;
  }

  ha-card {
    padding: 0;
    overflow: hidden;
    height: var(--dp-card-height, 600px);
    position: relative;
  }

  .dp-card {
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;
  }
`;
