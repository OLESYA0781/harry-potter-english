# Lost and Found finale

The hotel ends at Lost and Found. Competition Hall, the cake competition and the subsequent final interview are no longer in navigation, the map or teacher stage selection. Existing saved stages 4/5 display Lost and Found, without deleting their saved data. Removed competition item records and media remain archived; active inventories omit competition-only items. The four remaining stage IDs are unchanged.

Lost and Found now has two separate clickable drawer fronts aligned with the illustration. Upper drawer retains the existing `furniture:Lost and Found:counter` storage key; Lower drawer retains `furniture:Lost and Found:cupboard`. Previously saved contents therefore remain accessible. Initial unsaved contents include a card/watch in the upper drawer and a passport/make-up in the lower drawer. Saved positions always override these defaults. Both use the existing item move, container storage and cloud revision mechanisms.

Touch compatibility clicks are also suppressed after a layout change: a stage transition cannot accidentally activate a drawer that appears under the finger. A new mouse pointer gesture clears the touch suppression, and keyboard clicks are unaffected.

Validation: production build; 154 unit tests across 34 files; desktop and native-touch browser coverage for independent drawers, item transfer, extraction, reload restoration and no onward competition navigation. Screenshots 12–14 show drawer contents and the phone view. Live authenticated cross-device Supabase synchronization was not separately exercised; its implementation and stable save keys remain unchanged.
