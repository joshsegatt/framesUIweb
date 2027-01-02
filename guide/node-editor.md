---
description: Build and run your own workflows in the FramesUI node editor, with search, groups, notes, skipped nodes, queue and shortcuts.
---

# Node editor

The **Workflow** tab shows what happens behind a generation: each box is a step, and the lines carry the result from one to the next. You never need it to make images. It is there when you want to change how they are made.

![The node editor with a workflow open](/media/en/editor.jpg)

## Start from something that works

Open any result, click **⋯** and then **Open in Workflow**. You get the exact workflow that made it, with the same text and seed. **Default workflow** brings a simple one.

## Several workflows at once

Each open workflow has a tab at the top. **+** starts a new one, and a file you open gets its own tab. You can have up to 12. A tab keeps running while you work in another one, and the results are there when you come back.

An orange dot means there are changes that are not in a file. Tabs are still there the next time you open FramesUI, and closing one with that dot asks first.

## Build

- Press <kbd>/</kbd> or double-click the background to search for a node.
- Drag from a dot on the right side of a node to a dot on the left side of another. Only dots of the same type connect, and the colors help.
- Select some nodes and press <kbd>Ctrl</kbd> + <kbd>G</kbd> to group them.
- Search for **Note** to leave a text on the canvas. Notes never run.
- Drop a line on empty space to search only the nodes it fits. The one you pick comes in already connected.
- Double-click a line to add a **Reroute**, a small point that carries the line, so you can route it around other nodes.
- **Set by name** and **Get by name** connect without a line: give both the same name, and the Get delivers what goes into the Set. They are the Set and Get nodes of KJNodes, so workflows that use them open without that extension.
- **First available** delivers the first of its inputs that has something: mute the first one and the second is used. It is the Any Switch of rgthree, which also opens without the extension.

## Tidy up

Right-click a node, a selection or the background to open the menu:

- **Rename** gives a node a name of your own. Double-clicking its title does the same.
- **Collapse** leaves only the title, with the lines still connected.
- The colored dots change the color of the title.
- With two or more nodes selected, **Align to the left**, **Align to the top**, **Arrange in a row** and **Arrange in a column** line them up.

Names, colors and collapsed nodes are saved with the workflow, and go to and from ComfyUI.

## Subgraphs

A subgraph is a group of nodes folded into one, with only the fields its author chose to show. Workflows from ComfyUI often use them, and in the canvas they look like a node with a second sheet behind it. Change the fields and run, like any other node.

To see what is inside, double-click it, or click the icon in its title. A trail at the top left shows where you are: click a step of it, or press <kbd>Esc</kbd>, to go back. What you change inside is kept, and a subgraph can have others inside.

Inside, **Subgraph inputs** and **Subgraph outputs** are its connections to the outside. A field that says **set outside the subgraph** takes its value from the folded node.

To add a connection, drag from **New input** to a field or an input, or from a node to **New output**. A field you connect this way shows up on the folded node, with the value it had. Click the name of an input or output to rename it, or the **×** beside it to remove it with its connections. <kbd>Ctrl</kbd> + <kbd>Z</kbd> undoes any of these.

When the same subgraph appears more than once in a workflow, a change inside it applies to all of them, and each keeps its own field values. A copy you paste is separate.

To make one, select the nodes and choose **Make a subgraph** in the right-click menu, or press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>. The connections that crossed the selection become its inputs and outputs, and the workflow gives the same result. Rename it like any other node. **Unpack subgraph**, in the same menu, puts the nodes back in its place, with the values that were on it. If they do not fit there, the nodes to the right and below move to make room.

Subgraphs stay folded in `.frames` files and in the workflow you export to ComfyUI.

## A new seed on every run

The die next to a seed field makes FramesUI pick a new seed each time you run, so every run gives a different result. The number in the field is the one that was used. Click the die again to keep that seed. In ComfyUI this is the `randomize` option, and FramesUI follows it when you open a workflow from there.

## Skip or mute a node

Select one or more nodes and:

- <kbd>Ctrl</kbd> + <kbd>B</kbd> **skips** them: the input passes straight to the output of the same type, as if the node were not there. Useful to try the workflow without an upscale or a filter.
- <kbd>Ctrl</kbd> + <kbd>M</kbd> **mutes** them: they do not run, and neither does what needs them. The rest of the workflow still runs.

The node stays in place, faded, with **Skipped** or **Muted** in its title. Press the same shortcut again to turn it back on. Both are saved with the workflow.

## Run

Press **Run**, or <kbd>Ctrl</kbd> + <kbd>Enter</kbd>. Each node shows how long it took, and the ones that did not change are reused from the previous run. **Run up to here** runs only what a node needs, which saves time while you adjust it.

Images, videos, audio and text appear inside the node that made them. Audio does not go to the History: **Show in folder** opens the saved file.

The number next to **Run** says how many times to run, up to 50. If no seed is set to change on each run, the seeds change from the second run on, so the results are different.

Run again while one is going and it joins the queue, with a thumbnail of each.

## Save

<kbd>Ctrl</kbd> + <kbd>S</kbd> saves a `.frames` file, with groups, subgraphs, notes, reroutes and skipped or muted nodes. You can also open the `.json` files and images of ComfyUI: see [Open a ComfyUI workflow](./comfyui-workflows).

To take a workflow to ComfyUI, click **Export**:

- **Workflow (.json)**: opens in the ComfyUI editor, with notes, groups, subgraphs, reroutes and skipped nodes.
- **API format (.json)**: only what the engine runs, for scripts and the ComfyUI API.

## Shortcuts

See [Node editor shortcuts](./shortcuts#node-editor) for the keyboard and mouse controls.
