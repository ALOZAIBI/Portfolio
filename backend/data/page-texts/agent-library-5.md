1. The command that creates `Car` receives the virtual ID `VTL1`, which is returned to the LLM.
2. The LLM uses `VTL1` as the parent of `Wheels`, as if it were a real ID.
3. After approval, `Car` is created and Cameo gives it a real ID, such as `#324`.
4. `VTL1` is replaced by `#324` in the commands that follow, so `Wheels` is created in the right place.
5. The tool call history is updated too, so the LLM correctly understands what was created and when.

The LLM never needs to know that the first ID was temporary.

## Translation program

The second application has no chat at all. Some engineering projects are written in several languages in parallel, and a difference in meaning between two versions can cause serious mistakes. This program checks the translations stored in a Google Sheet and suggests better ones.

It uses two specialised agents:

1. The **scoring agent** rates each translation.
2. The program keeps the translations that scored below a chosen threshold.
3. The **translation agent** suggests a new version for each of them.

The files often contain more than 1,000 elements, too many for a single request, so the library splits them into small batches.

### Handling hallucinated fields

For every answer, the LLM must also name the field to fill in, and it sometimes gives a name that doesn't exist. I designed the program so that an invented field name can't damage the data:

1. The program checks that the field exists before writing anything.
2. If it doesn't, the program tries to correct a mistake the LLM sometimes makes: languages in the wrong order, such as `en_to_fr` instead of `fr_to_en`.
3. If the name is still wrong, nothing is written, and the element is sent to the LLM again in a second pass.

## Results

- The prototypes showed that LLM agents can be integrated into the team's engineering tools, and helped identify what users need from them.
- The same library worked for both a supervised assistant and an automated program.
- I presented the work to the whole team, and a demo video I made was shown at a systems engineering forum.
