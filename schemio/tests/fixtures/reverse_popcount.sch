# Counts four input bits with the consumers above their drivers.
# Edit to test connection order. Copy for another circuit shared by all interpreters.
scheme (a b c d) count (four two one):
 local ab cd carry_ab carry_cd carry_one pairs carry_pairs carry_two
 (carry_pairs carry_two) or (four)
 (pairs carry_one) half_adder (two carry_two)
 (carry_ab carry_cd) half_adder (pairs carry_pairs)
 (ab cd) half_adder (one carry_one)
 (a b) half_adder (ab carry_ab)
 (c d) half_adder (cd carry_cd)
end

scheme (a b) half_adder (sum carry):
 local either no_carry
 (either no_carry) and (sum)
 (carry) not (no_carry)
 (a b) or (either)
 (a b) and (carry)
end
