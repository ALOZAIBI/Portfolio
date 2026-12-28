## Overview

At Airbus Defence and Space, engineers could already chat with an LLM, but only in a browser. It knew nothing about the model they were working on and couldn't act on it.

During my internship I designed and built a Java library that brings LLM agents into existing software. It is a prototype, made to prove that the idea works and to find out what users need. It handles the API calls, conversation history, context and tool calls, so developers can focus on what the agent should do in their application.

I then used it in two very different places: an assistant inside Cameo Systems Modeler, a systems engineering tool, and an automated program that checks that systems described in several languages say the same thing in each one.(Placeholder, say that this proves the modularity and reusability and cleanliness of the library)

## Architecture

> **PLACEHOLDER**: UML and design explanation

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

for each element selected in the application:
    add its name, type and documentation to context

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

1. The LLM calls a tool.
2. The library intercepts the call and saves it as a command.
3. The LLM receives a response, so it can continue planning its next actions.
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

The assistant is a chat panel inside Cameo. Engineers select elements of their model to give it as context, then ask questions about them.

It has four tools:

| Tool | What it does |
|---|---|
| **Create block** | Adds a block with a name and documentation |
| **Remove element** | Deletes an element |
| **Set owner** | Moves an element under a new parent |
| **Change documentation** | Updates an element's description |

For example, an engineer types:
