# Tests a reduction before its vector is connected.
# Edit with vector semantics. Copy for another shared browser and CLI test.
scheme ([3:0]x) main (any all):
 local [3:0]inverted
 (inverted) | (any)
 (inverted) & (all)
 each (x) not (inverted)
end
