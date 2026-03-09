function getRandomColor() {
  return '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
}

document.getElementById('randomBtn').addEventListener('click', async () => {
  const color = getRandomColor();
  let [tab] = await chrome.tabs.query({active: true, currentWindow: true});
  chrome.scripting.executeScript({
    target: {tabId: tab.id},
    func: (color) => { document.body.style.backgroundColor = color; },
    args: [color]
  });
});
