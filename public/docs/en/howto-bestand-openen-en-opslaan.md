# Opening and saving a file

Goal: open a project from a file and keep your changes.

## When you need this

You start the day with yesterday's project, you get a file from a colleague or from another package, or you want to capture an interim state before you change something big. What the app keeps in a file is explained in [Files and formats](docs://uitleg-bestanden).

## Steps

### Opening a file

1. Choose *Home › File › Open*, or *File › Open*, or press Ctrl+O (⌘+O on a Mac). The *File* group is also on the *Table* tab.
2. Choose the file. You open one file at a time. On the desktop and in browsers with file access, such as Chrome and Edge, the window shows a list of file types: *All Supported*, *OpenPlanner Files*, *CSV Files*, *XML Files*, *MS Project Files* and *Primavera XER Files*.
3. The project opens in a new tab. If the current tab was still empty and unchanged, the project opens in it.
4. For CSV, MS Project XML, Primavera P6 XML, `.mpp` and `.xer`, a window appears by default with a short explanation of that format. A green block says what the app took over, an amber block what was not included or only partly, and a blue block how saving and writing back work. *Read more* opens the guide for that format. Click *Got it* to close the window. First tick *Don't show again for …* if you no longer want to see this explanation for that format. You turn it back on in the app settings, in the [Notices](settings://formatNotices) group.

When you open a project file (.opn), the tab shows the file name without the extension. For an import, it shows the project name and, if available, the P6 project code.

If you open a file that is already open in a tab, it opens again in a new tab of its own. Only a double-click in the desktop app goes to the tab that is already open (see below).

The app opens project files (`.opn`), `.csv`, `.xml` (MS Project XML or Primavera P6 XML), `.mpp` and `.xer`. For the last two there are separate steps in [Opening an MS Project file (.mpp)](docs://howto-mpp-openen) and [Opening a Primavera P6 file (.xer)](docs://howto-xer-openen). An `.ifc` file no longer opens. If you still try to open one, for example from *Recent*, the app reports: *IFC files are no longer supported. Open an OpenPlanner project (.opn), or import the schedule from MS Project, Primavera P6 or CSV.* If a project file is damaged, you see *This file is not a readable OpenPlanner project (.opn). It may be damaged.* A project file from a newer version of the app gives *This .opn file was made by a newer version of OpenPlanner. Open it with a newer version.*

### Dragging a file into the app

1. Drag one or more files from your file manager or Finder onto the app window.
2. While you drag, a grey layer covers the window, with *Drop to open* and *Project file or import*.
3. Release the mouse button. The app opens the files in the order you dragged them. The last file is then the active tab. If the current tab was empty and unchanged, the first file opens in it.
4. If a file shows the explanation of its format, the next file opens only after you close that explanation with *Got it*. This way each file gets its own explanation.

A project with changes stays in its own tab; dragging replaces nothing. A dragged project file (.opn) then works like an opened file: *Save* writes to it, except in browsers that only download, such as Firefox.

A file in a format that the app does not know, such as a `.pdf`, does not open. You then see the message *Not opened: drawing.pdf.* The other files from the same drag open as usual.

If a dialog or question is open, dragging opens nothing. If you open a dialog while the app is still reading a large file, that file opens only when you close the dialog. In the browser, the mouse pointer then shows a no-entry sign. In the desktop app, the message *Not opened: plan.opn. Close the open dialog first.* appears.

### Opening a file with a double-click (desktop app)

The installer does not associate `.opn` with the app. To open a file with a double-click, associate the format yourself: on Windows, right-click the file, choose *Open with* and *Choose another app*. The app then opens the file as with *Open*, in its own tab. If the app is already running, the file opens in that window. If the file is already open in a tab there, the app goes to that tab. This also works from the command line, with the path as an argument.

If a dialog is open when the app starts, such as the welcome dialog, the file opens as soon as you close that dialog. If the file does not exist, or is in a format the app does not know, you see the usual message and the app stays open. The app cannot yet read a file outside your home folder this way; open it with *Open* instead.

### Opening a recent project

Choose *Home › File › Recent* and click a file in the list, or choose *File › Recent*. The list keeps up to ten files that the app can reopen. Downloads and exported progress sheets do not appear in it. Here too, an explanation appears by default for CSV, MS Project XML, Primavera P6 XML, `.mpp` and `.xer`. The desktop app shows the path for each file, a browser only the name.

To take a file out of the list, point at it and click the cross on its right. *Clear list*, at the top right of the list, takes all files out at once. The file itself stays where it is; only its entry in *Recent* goes. You cannot undo this.

If the app can no longer read a file in the list, for example because you moved it, it disappears from the list without a message. In browsers without file access, such as Firefox, *Recent* stays empty.

### Saving

Choose *Home › File › Save* or *File › Save*, or press Ctrl+S. Saving works as follows.

1. If the app can update the project file, it writes back to that file.
2. If the project has no file yet, the app suggests a name ending in `.opn`. On the desktop and in browsers with a save dialog, you choose where the file goes.
3. In Firefox, saving locally downloads a copy each time. The first time in a session you see the message *Saved as a download: 'name.opn' is in your downloads folder. This browser does not let the app write to a place of its own, so every save creates a new download. In Chrome, Edge or the desktop app, Save simply updates the same file.*
4. If you deny write access in Chrome or Edge, you can choose another file in the save dialog. If the browser also blocks that dialog, the app downloads a copy. The first time this happens in a session, you get an explanation with a link to [Files](docs://uitleg-bestanden).

While saving, the status bar shows *Saving…* at the bottom right; you can keep working in the meantime. After saving, the *Unsaved* marker disappears: the dot on the tab and the asterisk before the project name at the top. The status bar then shows *Saved* with the time, for example *Saved 14:32*. Anything you changed while saving is not in the file: after that it shows *Unsaved* again.

### Saving under another name

Choose *Home › File › Save As* or *File › Save As*, or press Ctrl+Shift+S. On the desktop, choose a name and location. You can also do this in Chrome and Edge. After you save to the chosen location, Ctrl+S writes to that file. In Firefox, saving locally downloads a copy each time.

### Closing a project

Click the cross on the tab, or choose *File › Close project*. If the project has changes that you did not save, the app asks: *Unsaved changes: 'name' has changes that haven't been saved yet.* You choose *Cancel* (the project stays open), *Don't save* (the project closes and your changes are gone) or *Save* (save first, then close). If a save is still running, closing waits for it: the screen shows *Still saving…*, and as soon as the save is done, closing continues. The same applies to quitting the app. Installing an update also waits until the save is done. If you close the whole app on the desktop (with the close button, Alt+F4 or your operating system's menu), it asks this for every project with changes; *Cancel*, or a save that fails, stops the closing. After such a normal close the app cleans up the recovery copies of that session, so the recovery window only appears after a real crash. If a project has changes and you close the browser tab or window, the browser asks for confirmation.

## Pitfalls and what the app does then

**Updating the project file you opened.** If the app has write access, *Save* updates the opened file. To keep the original, use *Save As* and save a copy.

**Other formats are never overwritten.** A `.csv`, `.xml`, `.mpp` or `.xer` has no file after opening. *Save* writes a new project file (.opn) and leaves the original alone.

**Saving a local file in Firefox.** Each time you press Ctrl+S, the app downloads a copy. It uses the project name to suggest a file name.

**Write permission in Chrome and Edge.** When you press Ctrl+S, the browser may ask for permission to update the local file you opened. If you deny permission, the app tries to open the save dialog.

**A message about duplicate ids or relations that do not count.** After opening, a message can stay on screen. If it says *Objects with a duplicate id in this file*, each duplicate object got its own id and references point to the first occurrence. Check relations and assignments then. If it says *relation(s) could not be included in the calculation*, the relation sat on a summary task and has no effect, for example a task linked to its own summary. The file itself stays unchanged. See [Adding relations](docs://howto-relaties-leggen) for what a relation on a summary task does.

**Saving can fail.** If saving gives an error, the app reports *Failed to save*, with the reason. If Chrome or Edge then offers a save dialog, the error notification appears before that dialog. If you cancel that window, your project stays open and marked *Unsaved*. If saving to the other file succeeds, that marker disappears and your project uses that file from then on. Changes you made while saving remain marked *Unsaved*. The error notification about the earlier attempt stays until you close it. If the second attempt also fails, the same notification shows the latest reason.

## See also

- [Files and formats](docs://uitleg-bestanden): what the app keeps when you save and how the app treats formats.
- [Turning on AutoSave](docs://howto-automatisch-opslaan): letting the app update your file itself.
- [Exporting](docs://howto-exporteren): making a copy in another format.
- [Recovering after a crash](docs://howto-herstellen-na-een-crash): what you do if the app did not close cleanly.
- [Import and export formats](docs://ref-import-exportformaten): per format what is carried over and what is not.
