1. The command that creates `Car` receives the virtual ID `VTL1`, which is returned to the LLM.
2. The LLM uses `VTL1` as the parent of `Wheels`, as if it were a real ID.
3. After approval, `Car` is created and Cameo gives it a real ID, such as `#324`.
4. `VTL1` is replaced by `#324` in the commands that follow, so `Wheels` is created in the right place.
5. The tool call history is updated too, so the LLM correctly understands what was created and when.

The LLM never needs to know that the first ID was temporary.

## Translation program

The second application has no chat at all. Some engineering projects are written in several languages in parallel, and a difference in meaning between two versions can cause serious mistakes. The program ensures semantic consistency between translations stored in a Google Sheet.

It uses two specialised agents:

- A **scoring agent** rates each translation.
- A **translation agent** suggests a new version for each translation with a score below the threshold.

The files often contain more than 1,000 elements, too many for a single request, so the library splits them into smaller batches.

### Handling hallucinations

No one approves each action here, so the program has to catch the LLM's mistakes itself. The LLM chooses where each score or translation is written, and it sometimes picks a place that doesn't exist.

The program checks every answer before writing it. It fixes simple mistakes automatically. If it can't, it writes nothing and sends the element to the LLM again in a second pass.

## Results

- The prototypes showed that LLM agents can be integrated into the team's engineering tools, and helped identify what users need from them.
- The same library worked for both a supervised assistant and an automated program.
- I made a demo video of the library, which a colleague presented at a systems engineering forum.
