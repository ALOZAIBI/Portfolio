## Overview

At Airbus Defence and Space, engineers could already chat with an LLM, but only in a browser. It knew nothing about the model they were working on and couldn't act on it.

During my internship I designed and built a Java library that brings LLM agents into existing software. I built it without any third-party agent framework: it talks to the LLM directly through the OpenAI API specification. It is a prototype, made to prove the feasibility, and to collect user needs. It handles the API calls, conversation history, context and tool calls, so developers can focus on what the agent should do in their application.

I then used it in two very different places: an assistant inside Cameo Systems Modeler, a systems engineering tool, and an automated localisation program that checks semantic consistency of a system described in several languages. Both use the same library, with only the application-specific code written separately, which shows that its design is modular and reusable. A demo video I made of it was also presented at a systems engineering forum.

## Architecture

The library doesn't know anything about the application that uses it. It only defines a few building blocks, which the developer fills in or extends.