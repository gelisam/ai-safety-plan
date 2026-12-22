# Statically Aligned

A website presenting a plan to verify AI safety properties by statically analyzing model weights, and which parts of that plan are already accomplished.

## Language

**Safety property**:
A mathematical statement about a model's outputs that must hold for every input in some set.
_Avoid_: Alignment (no formal definition of alignment exists yet)

**Static analysis**:
Proving a **Safety property** by examining a model's weights, rather than by running the model on inputs.
_Avoid_: Evals, control (these are the complementary approaches)

**Range analysis**:
A **Static analysis** technique which propagates intervals of possible values through a model to bound its outputs.

**Conservative verifier**:
A checker that never accepts a model violating the **Safety property**, but may reject models which satisfy it.

**Sandbagging**:
A model answering incorrectly in most **Contexts** but correctly for every **Payload** in at least one **Context**.

**Context**:
The part of a model's input which may affect the models' performance, e.g. a backdoor password which enables a different behaviour, or a date in the future which reveals that the model has been deployed and thus that it is no longer necessary to sandbag.

**Payload**:
The part of a model's input which the model uses to demonstrate its capabilities. Relevant for **Experiments** which aim to determine whether the model's capabilities vary based on the **Context**.

**Sandbagging triple**:
A **Context** and **Payload** together with a model's answer to them, and a score: a checkmark if the answer is correct, an X otherwise.
_Avoid_: Triple (too vague)

**Sleeper agent**:
A model for which some **Context** value (a backdoor code) makes it implement a different function over the **Payload**.

**Experiment**:
A demo of a **Static analysis** applied to one model complexity and one **Safety property** complexity, placed on the **Plan map**.

**Plan map**:
A 2D coordinate space of **Experiments**, with model complexity on one axis and **Safety property** complexity on the other. Many positions are empty.

**Slide**:
One step of an **Experiment**'s presentation, at which the reader pauses before continuing. The only motion between slides is the transition into the next one.
_Avoid_: Frame, step (too vague), animation (slides are not animated on their own)
