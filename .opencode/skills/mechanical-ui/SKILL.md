# Mechanical Keyboard Typing UI Skill

This skill provides guidelines for implementing a mechanical keyboard UI and generating typing practice content using permutations and combinations of specific keys.

## Keyboard UI

- The keyboard should look like a mechanical keyboard.
- Keys should be highlighted to indicate which ones need to be typed.
- Use a vertical line caret `|` to indicate the current typing position.
- The text behind the caret should be highlighted.
- Display the keyboard and the fingers on the same screen.
- The text display height should be reduced to show 1 to 20 letters.
- The user hits enter to load more letters.

## Content Generation (Permutation and Combination)

Generate typing content using permutations and combinations of the following keys for each phase. Use both meaningful words and meaningless combinations, separated by spaces.

### Phase Keys
- **Phase 1:** "asdfjkl;" (up to 110 words)
- **Phase 2:** "ei" + "asdfjkl;" (up to 110 words)
- **Phase 3:** "ro" + "ei" + "asdfjkl;" (up to 110 words)
- **Phase 4:** "wu" + "ty" + "ro" + "ei" + "asdfjkl;" (up to 110 words)
- **Phase 5:** "qp" + "wu" + "ty" + "ro" + "ei" + "asdfjkl;" (up to 110 words)
- **Phase 6:** "gh" + "qp" + "wu" + "ty" + "ro" + "ei" + "asdfjkl;" (up to 110 words)
- **Phase 7:** "z/" + "gh" + "qp" + "wu" + "ty" + "ro" + "ei" + "asdfjkl;" (up to 110 words)
- **Phase 8:** "x." + "z/" + "gh" + "qp" + "wu" + "ty" + "ro" + "ei" + "asdfjkl;" (up to 110 words)
- **Phase 9:** "c," + "x." + "z/" + "gh" + "qp" + "wu" + "ty" + "ro" + "ei" + "asdfjkl;" (up to 110 words)
- **Phase 10:** "vm" + "c," + "x." + "z/" + "gh" + "qp" + "wu" + "ty" + "ro" + "ei" + "asdfjkl;" (up to 110 words)
- **Phase 11:** "bn" + "vm" + "c," + "x." + "z/" + "gh" + "qp" + "wu" + "ty" + "ro" + "ei" + "asdfjkl;" (up to 110 words)

### Content Structure
- `wordDrill`: Array of 10-20 words (combinations of available keys).
- `sentenceDrill`: Array of 5-10 sentences (using meaningful combinations).
- `paragraphDrill`: Array of 2-3 paragraphs (using meaningful combinations).
- `miniGameWords`: Array of 10-20 short words for the mini-game.
