Accepted changes can be undone. I used the hook that runs before the commands to save a Cameo transaction, so the engineer can undo the agent's changes like their own.

### Virtual IDs

Human approval created a new problem, managing nested object creation. To put `Wheels` inside `Car`, the LLM needs the ID of `Car`. But Cameo only assigns that ID when the element is created, but nothing is actually created until the user approves.

My solution was to give each planned element a **virtual ID**:


