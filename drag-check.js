const getRects = (prefix, count) => Array.from({ length: count }, (_, i) => 
  document.querySelector(`[data-acc-text="${prefix}${i + 1}"]`)?.getBoundingClientRect()
).filter(Boolean);

function checkDropAreas() {
  // Fetching it inside ensures it always gets the current slide's count
  const ddc = Number(getVar("DDC")) || 0; 
  if (ddc === 0) return;

  const drops = getRects("DropZone", ddc);
  const drags = getRects("DragItem", ddc);
  
  // Dynamic validation based on your SL variable count
  if (drops.length < ddc) return; 

  const isComplete = drops.every(r1 => drags.some(r2 => 
    r2.left < r1.right && r2.right > r1.left && r2.top < r1.bottom && r2.bottom > r1.top
  ));

  if (getVar("checkState") !== isComplete) {
    setVar("checkState", isComplete);
    console.log(`Check state updated to: ${isComplete} for ${ddc} items.`);
  }
}

window.dragInterval = clearInterval(window.dragInterval) || setInterval(checkDropAreas, 300);
