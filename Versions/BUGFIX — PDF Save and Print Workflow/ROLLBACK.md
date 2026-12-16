# Removal

qa/remove-phase.py removes this layer from an external scratch tree, stripping its fragments, manifest entries and marked hooks. qa/test-removal.py proves the predecessor byte for byte and refusal safeguards.

Depends on Template PDF Export for snapshot/writer and Phase 11.1 for character-list load/discard handling. Optional PDF Details Appendix is guarded; removing it leaves the save dialog functional. Remove this layer before Template PDF Export. All dialog markup and listeners live in this UI fragment.
<!-- PART F PHASE 0.7.1 BEGIN dependency-note -->

Read by Phase 0.7.1 (Part F), the Android app's file export (added 16 December 2026). In the Android app only, its page half catches this dialog's Save PDF and Open PDF to print and hands the PDF to Android's Save screen and print screen. It reads the dialog's file-name box (`#ps7-name`), read-only, to name the print job, and uses "Character sheet.pdf" when the box is not there. Removing this layer breaks no Phase 0.7.1 code. If this dialog changes how it saves or opens the PDF, run Phase 0.7.1's `qa/run-checks.py`: it drives this dialog in a browser set up like Android's.
<!-- END PART F PHASE 0.7.1 -->
