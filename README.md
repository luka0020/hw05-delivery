## Test outputs
- `42, 6, false`: `Order: 42 GEL | Distance: 6 km | Member: false | paid delivery (6 GEL) | Total: 48 GEL`
- `55, 6, false`: `Order: 55 GEL | Distance: 6 km | Member: false | free delivery (0 GEL) | Total: 55 GEL`
- `20, 10, true`: `Order: 20 GEL | Distance: 10 km | Member: true | free delivery (0 GEL) | Total: 20 GEL`

## Bug & fix
- **Error:** `ReferenceError: fee is not defined` (when logging `fee` instead of `deliveryFee`).
- **Fix:** Replaced `fee` with `deliveryFee` in the template literal output.
