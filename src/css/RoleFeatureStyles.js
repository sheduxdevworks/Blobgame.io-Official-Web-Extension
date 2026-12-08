export const VIP_BADGE_STYLE_ID = 'blobio-vip-role-style';
export const CHAT_ROLE_STYLE_ID = 'blobio-chat-role-style';

export const VIP_BADGE_CSS = `
.blobio-vip-plus-slot {
  position: fixed !important;
  left: var(--blobio-vip-plus-left, -9999px) !important;
  top: var(--blobio-vip-plus-top, -9999px) !important;
  z-index: 4 !important;
  display: block !important;
  width: var(--blobio-vip-plus-width, 111px) !important;
  height: var(--blobio-vip-plus-height, 106px) !important;
  margin: 0 !important;
  line-height: 0 !important;
  transform: translateY(-50%) !important;
  pointer-events: none !important;
  isolation: isolate;
}

.blobio-vip-plus-icon {
  position: absolute !important;
  inset: 0 !important;
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  max-width: none !important;
  margin: 0 !important;
  object-fit: contain !important;
  transform: rotate(-7deg) scale(1) !important;
  transform-origin: center;
  transition: transform 880ms cubic-bezier(0.22, 1, 0.36, 1), filter 940ms ease !important;
  filter: none;
  cursor: pointer;
  pointer-events: auto !important;
}

.blobio-vip-plus-icon:hover {
  transform: rotate(-7deg) scale(1.06) !important;
  filter: none;
}

.blobio-vip-plus-time {
  position: absolute;
  left: 52%;
  top: 69%;
  display: inline-flex;
  align-items: flex-end;
  justify-content: center;
  max-width: 96%;
  transform: translate(-50%, -50%) rotate(-7deg);
  color: var(--blobio-fg, #fafafa);
  font-size: clamp(17.91px, calc(var(--blobio-vip-plus-height, 106px) * 0.1791), 35.82px);
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.02em;
  text-align: center;
  white-space: nowrap;
  
  pointer-events: none;
}

.blobio-vip-plus-time.is-unlimited {
  color: #fff7cf;
  
  animation: blobio-vip-unlimited-pulse 2800ms ease-in-out infinite;
}

.blobio-vip-plus-time-letter {
  display: inline-block;
  transform: translateY(var(--blobio-vip-letter-y, 0px)) rotate(var(--blobio-vip-letter-rotate, 0deg));
  transform-origin: center bottom;
  text-shadow: inherit;
}

.blobio-vip-plus-time-letter.is-space {
  width: 0.35em;
}

@keyframes blobio-vip-unlimited-pulse {
  0%, 100% {
    opacity: 0.84;
    transform: translate(-50%, -50%) rotate(-7deg) scale(0.98);
  }
  50% {
    opacity: 1;
    transform: translate(-50%, -50%) rotate(-7deg) scale(1.04);
  }
}

@media (prefers-reduced-motion: reduce) {
  .blobio-vip-plus-icon,
  .blobio-vip-plus-time.is-unlimited {
    transition: none !important;
    animation: none !important;
  }
}
`;

export const CHAT_ROLE_CSS = `

#chat li.blobio-chat-muted-message {
  display: none !important;
}

#chat .blobio-extension-chat-tag {
  font-weight: 600 !important;
}

#chat .blobio-chat-vip-plus-tag {
  color: #ffd34f !important;
  text-decoration: none !important;
  
}

#chat .blobio-chat-vip-plus-tag.is-admin-combined {
  text-decoration: none !important;
  
}

#chat .blobio-chat-admin-tag {
  color: var(--blobio-fg-muted, #a1a1aa) !important;
  font-style: italic !important;
  text-decoration: none !important;
  text-shadow:
    -1px -1px 0 #000,
     0 -1px 0 #000,
     1px -1px 0 #000,
    -1px 0 0 #000,
     1px 0 0 #000,
    -1px 1px 0 #000,
     0 1px 0 #000,
     1px 1px 0 #000,
    -2px 0 0 #000,
     2px 0 0 #000,
     0 -2px 0 #000,
     0 2px 0 #000 !important;
}

#chat .blobio-chat-friend-text:not(.blobio-extension-chat-tag):not(.blobio-chat-admin-username) {
  color: var(--blobio-fg-muted, #a1a1aa) !important;
  text-shadow:
    -1px -1px 0 #000,
     0 -1px 0 #000,
     1px -1px 0 #000,
    -1px 0 0 #000,
     1px 0 0 #000,
    -1px 1px 0 #000,
     0 1px 0 #000,
     1px 1px 0 #000,
    -2px 0 0 #000,
     2px 0 0 #000,
     0 -2px 0 #000,
     0 2px 0 #000 !important;
}

#chat .blobio-chat-admin-username {
  font-weight: 600 !important;
  font-style: italic !important;
  text-decoration: none !important;
  text-shadow:
    -1px -1px 0 #000,
     0 -1px 0 #000,
     1px -1px 0 #000,
    -1px 0 0 #000,
     1px 0 0 #000,
    -1px 1px 0 #000,
     0 1px 0 #000,
     1px 1px 0 #000,
    -2px 0 0 #000,
     2px 0 0 #000,
     0 -2px 0 #000,
     0 2px 0 #000 !important;
}

#chat .blobio-chat-admin-message {
  color: var(--blobio-fg-muted, #a1a1aa) !important;
  font-weight: 600 !important;
  font-style: italic !important;
  text-decoration: underline !important;
  text-underline-offset: 2px;
}

#chat .blobio-chat-clan-tag {
  color: #a9a9a9 !important;
  font-weight: 600 !important;
  text-decoration: none !important;
  
}

#chat .blobio-chat-built-in-vip-hidden,
#chat .blobio-chat-built-in-md-hidden {
  display: none !important;
}
`;
