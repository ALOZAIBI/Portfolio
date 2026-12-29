`ChatBot` is the entry point. It sends the requests and keeps the message history. Context and tools are both optional, so a project can start with a simple chat and add the rest when it needs it.

- **Giving it information:** a `Context` is a list of entries. Each `ContextEntry` describes one element as named fields, such as its name and documentation. This works for any kind of data, and a large context can be split into smaller ones.
- **Letting it act:** `Tool` is an abstract class. For each action, the developer extends it and writes what `execute` does in their application.
- **Staying in control:** a tool call creates a `Command` instead of running the action. The `CommandsExecutor` stores the commands and only runs them when the application tells it to.
- **Adding custom steps:** with `CommandExecutionHook`, the application can run its own code before and after the commands.

I chose to separate `Command` from `Tool`. The tool knows how to do an action, and the command records what the LLM asked for. This separation is what makes it possible to show the actions to the user before anything happens.

## Adding it to an application

*The code belongs to Airbus, so these examples are simplified pseudocode.*

A basic chat takes two instructions:

```
bot = new ChatBot
answer = bot.ask("What does this system do?")
```

To make it aware of the application, the developer writes code that reads data from the software and converts it to text. The library then adds that text to the request:

```
context = empty

for each element to be exposed to the agent:
    add the relevant information to be given to the agent (such as name, description, etc.)

bot.ask("Summarise the selected elements", context)
```

To let it act, the developer writes tools. The name and descriptions tell the LLM when and how to use each one:

```
Tool "rename element"
    description: "Renames an element of the model"
    parameters:
        id:       "The element to rename"
        new name: "Its new name"

    when executed:
        find the element with this id
        change its name to the new name
```

## Keeping a human in the loop

LLMs can hallucinate, and a wrong action could damage an engineering model. The simple solution is to tell the LLM to ask for confirmation first, but nothing guarantees that it will obey, or that it will then do what it announced.

I wanted the approval step to be enforced by the code, not by the prompt. So a tool call never executes anything directly. It creates a **command**: an object that stores the tool's name and the parameters chosen by the LLM.

A **tool response** acts as a confirmation that the tool call was handled and tells the LLM what it did.

1. The LLM calls a tool.
2. The library intercepts the call and saves it as a command.
3. The LLM receives a tool response, so it can continue planning its next actions.
4. The application shows the saved commands to the user.
5. If the user accepts, the commands are executed. If not, they are discarded.

```
when the LLM calls a tool:
    command = tool.createCommand(parameters)
    add command to CommandsExecutor
    send the tool's response to the LLM

when the LLM has finished:
    show the commands to the user

    if the user accepts:
        run the "before" hook
        CommandsExecutor executes each command
        run the "after" hook
    else:
        discard the commands
```

The two hooks let the application run its own code before and after the commands.

Separating the request from its execution made other things possible too:

- **Extra data:** the application can add its own values to a command before it is saved. The virtual IDs below rely on this.
- **Editing before approval:** since the parameters are stored, a future version could let the user correct them instead of rejecting the whole action.

## Inside Cameo Systems Modeler

The assistant is a chat panel inside Cameo. Engineers select elements of their model to give it as context, then ask questions about them. A model contains many types of elements, and the information useful to the agent isn't the same for each type. So I choose what to send to the agent based on the element's type.

It has five tools. The first four use IDs to refer to elements of the model, while the last one only needs an ontology (a structured description of concepts and their relationships):

| Tool | What it does |
|---|---|
| **Create block** | Adds a block with a name and documentation |
| **Remove element** | Deletes an element |
| **Set owner** | Moves an element under a new parent |
| **Change documentation** | Updates an element's description |
| **Create model** | Creates a complete model from an ontology, with typed elements and their relationships |

For example, an engineer types:
