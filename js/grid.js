// Divide the screen into squares of about the width of a finger.
export function makeGrid(width, height, size = 48) {
  const columns = Math.max(1, Math.round(width / size));
  const rows = Math.max(1, Math.round(height / size));
  return { columns, rows, total: columns * rows };
}

// Find the square at a point. The last pixel belongs to the last square.
export function squareAt(grid, rect, x, y) {
  const column = Math.floor(((x - rect.left) / rect.width) * grid.columns);
  const row = Math.floor(((y - rect.top) / rect.height) * grid.rows);
  const limit = (value, count) => Math.min(count - 1, Math.max(0, value));
  return limit(row, grid.rows) * grid.columns + limit(column, grid.columns);
}
