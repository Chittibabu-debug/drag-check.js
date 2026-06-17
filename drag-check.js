// Connect to Storyline's Player Object
const player = typeof GetPlayer === "function" ? GetPlayer() : null;
const getVar = (name) => player ? player.getVar(name) : null;
const setVar = (name, value) => player ? player.setVar(name, value) : null;

const getRects = (prefix, count) => Array.from({ length: count }, (_, i) => 
  document.querySelector(`[data-acc-text="${prefix}${i + 1}"]`)?.getBoundingClientRect()
).filter(Boolean);

function checkDropAreas() {
  if (!player) return; // Halt if not running inside Storyline environment

  const ddc = Number(getVar("DDC")) || 0; 
  if (ddc === 0) return;

  const drops = getRects("DropZone", ddc);
  const drags = getRects("DragItem", ddc);
  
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
