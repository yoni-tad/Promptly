export default defineBackground(() => {
  console.log('Hello background!', { id: browser.runtime.id });

  const chromeApi = (globalThis as any).chrome as any;

  chromeApi?.sidePanel?.setPanelBehavior({
    openPanelOnActionClick: true,
  });

});