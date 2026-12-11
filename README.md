# company-wiki

A local wiki website system that doesn't need server hosting and can accommodate one admin and multiple editors, the latter sharing one set of login credentials.

The wiki itself ("Tudástár") is the `Tudastar/` folder: one `index.html` plus a data file. The interface is in Hungarian.

## Setup

1. Copy the whole `Tudastar` folder onto the NAS (or any shared drive).
2. Open `Tudastar/index.html` by double-clicking it. Reading works in any browser.
3. Open it in **Google Chrome** or **Microsoft Edge** to edit. Use **Admin belépés** at the bottom of the page. The first admin login sets the admin password.
4. In the Admin panel, set the editor password and share it with the editors.
5. At first login, the browser asks for folder access. Choose the `Tudastar` folder and allow changes.

## Updating an existing installation

Replace **only `Tudastar/index.html`**. Never overwrite `Tudastar/adatok/`, which holds all entries, settings and passwords. Also keep `kepek/`, `mellekletek/`, `videok/` and `elozmenyek/`, which hold the images, attachments, videos and version history.

## Folder layout

| Folder | Contents |
| --- | --- |
| `adatok/` | `tudastar-adatok.js`: all entries, categories, settings, change log; `piszkozatok/`: autosaved drafts; `szerkesztes/`: "who is editing" markers |
| `kepek/` | Images inserted into entries, thumbnails |
| `mellekletek/` | Attachments (PDFs, .ai cutting files, …) |
| `videok/` | Video files inserted into entries |
| `elozmenyek/` | Previous version of every entry, plus a daily full backup in `_teljes/` |

## Notes

- There is no server. Editing works through the browser's File System Access API, which is why editing needs Chrome or Edge.
- Passwords only keep people from editing by accident. They are not real security: anyone with write access to the NAS folder can change the files directly.
- YouTube videos appear as preview cards that open on YouTube. YouTube doesn't allow its player to be embedded in pages opened from a file.
