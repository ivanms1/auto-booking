const channel = new BroadcastChannel('auth-session');

export function notifySessionChange() {
  channel.postMessage('changed');
}

export function subscribeToSessionChanges(onChange: () => void) {
  const handler = (event: MessageEvent) => {
    if (event.data === 'changed') onChange();
  };

  channel.addEventListener('message', handler);
  return () => { channel.removeEventListener('message', handler); };
}