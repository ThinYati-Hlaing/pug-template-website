export function getClosestSiblingWithClass(el, className) {
  let prev = el.previousElementSibling;
  let next = el.nextElementSibling;

  while (prev || next) {
    if (prev && prev.classList.contains(className)) return prev;
    if (next && next.classList.contains(className)) return next;

    prev = prev?.previousElementSibling ?? null;
    next = next?.nextElementSibling ?? null;
  }

  return null;
}
