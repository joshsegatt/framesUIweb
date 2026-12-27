---
description: Install reviewed node packs in FramesUI, turn them on and off, and understand how they are checked.
---

# Extensions

Extensions are packs of nodes made by the community. You only need one when a workflow asks for it.

![The Extensions page](/media/en/extensions.jpg)

## The list

| Extension | What for |
|---|---|
| **GGUF** | Loads compressed models, in versions that fit on 6 to 8 GB cards |
| **KJNodes** | More than 250 utility nodes, used in many community workflows |
| **Video Helper Suite** | Loads, cuts and joins videos and image sequences |
| **Custom Scripts** | Math and text nodes: show, join and save text |
| **Inpaint Crop and Stitch** | Redoes only the masked part of an image, at the size you choose |
| **Detail Daemon** | More or less fine detail in the image, in workflows with a custom sampler |
| **Inpaint Nodes** | Prepares the masked part before redoing it: grows the mask, fills or blurs under it, matches the colors |
| **Image Saver** | Saves images with the generation settings inside, in the format Civitai reads |
| **Logic** | Decisions inside a workflow: compares two values and picks one of two results |
| **Image Selector** | Picks some of the images in a batch, by number, and passes only those on |
| **ComfyMath** | Math inside a workflow: numbers, comparisons, vectors, and the SDXL size closest to an image |
| **InpaintEasy** | Cuts out the masked part of an image, resizes image and mask together, and puts it back |
| **Prompt Control** | Changes the prompt and the LoRAs while the image is made, from the text itself, and gives each part of the image its own prompt |
| **Krea 2 Edit** | Edits a photo from a written instruction with the Krea 2 model. The model and its edit LoRA are downloaded apart |
| **Advanced CLIP Text Encode** | Sets how much each word of the prompt counts, with the weight rules of other apps. For SD 1.5 and SDXL |
| **Krea 2 Ostris Edit** | Runs the Krea 2 edit LoRAs trained with ai-toolkit, with up to three photos. The model and the LoRA are downloaded apart |
| **Advanced Redux Control** | Sets how much a reference photo counts in FLUX.1, so the prompt is followed too. The models are downloaded apart |
| **Adaptive Guidance** | Makes images faster by turning CFG off once it hardly changes the image any more. For models that use a negative prompt, such as SDXL |
| **Krea 2 Style Transfer** | Makes a new Krea 2 image in the style of one or two photos, without training a LoRA. The model is downloaded apart |
| **IC-Light Native** | Relights a cut-out subject with Stable Diffusion 1.5, from a text, a light map or another photo. The model is downloaded apart |
| **Sigmoid Offset Scheduler** | One more way to spread the steps of an image, made for the Chroma model. It also joins the scheduler list of every KSampler |
| **Cutoff** | Keeps each colour or detail on its own part of the prompt, for Stable Diffusion 1.5 and SDXL |
| **Wan MoE Scheduler** | For Wan 2.2: finds the shift that makes the change from the high noise model to the low noise one fall on the step you choose |
| **Krea 2 Conditioning Control** | Gives more weight to the parts of a Krea 2 prompt that carry the fine detail |

Click **Install**. The engine restarts, and the new nodes appear in the editor. **Turn off** keeps the files without loading them, and **Remove** puts the engine's libraries back to how they were.

Image Saver goes online: it asks civitai.com about the models in the workflow, sending only their fingerprint (hash), never your prompt or images. Turn off **download_civitai_data** in its nodes to keep it offline.

## Why so few

An extension is a program, and it runs with your permissions. So FramesUI only installs the ones on this list, each in a version whose code was reviewed, and:

- checks the code every time the engine starts, and does not load it if something changed;
- installs only the exact library files of a fixed list, checked by their SHA-256, and never replaces a library the engine already has, PyTorch included;
- undoes everything if a step fails.

If the engine does not start with an extension, FramesUI starts without it and tells you.

Missing one? [Open an issue](https://github.com/joshsegatt/FramesUI/issues) with the link to the pack and the workflow that needs it.
