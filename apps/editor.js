/*
This file is part of "bogOS"

Copyright (C) 2026 mortally4634

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as published
by the Free Software Foundation, either version 3 of the License, or
(at your option) any later version, with the HWABAG License Modifier applied.

The HWABAG License Modifier requires the inclusion of an additional image (HWABAG.png)
in the top level this software's directory tree. This content is clearly
separable from functional elements and does not restrict user freedoms.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

Modifier text is available in LICENSE file provided with this software
*/

"use strict";
/* Text Editor — edit files stored in the bogo filesystem. */
(window.APPS = window.APPS || {}).editor = {
  title: "Editor", glyph: "E",
  launch(filePath){
    WM.open({ title: filePath ? "Editor — " + filePath : "Editor", icon: "✎", w: 480, h: 340,
      mount: (body, win) => mountEditor(body, win, filePath) });
  }
};

function mountEditor(body, win, filePath){
  let content = "";
  if(filePath){ try{ content = FS.read(filePath); }catch(e){ /* new/unknown file */ } }
  body.innerHTML = `<div style="height:100%;display:flex;flex-direction:column">
    <div class="toolbar">
      <button data-a="save">Save</button>
      <input class="fn" placeholder="/path/to/file.txt" value="${(filePath||"").replace(/"/g,'&quot;')}" style="flex:1;padding:3px 7px">
    </div>
    <textarea class="ed" spellcheck="false" style="flex:1;border:0;border-radius:0;padding:10px;resize:none;background:var(--field);font-family:var(--mono)"></textarea>
    <div class="st" style="padding:5px 10px;border-top:1px solid var(--line);color:var(--dim);font-size:11px"></div>
  </div>`;
  const ta = body.querySelector(".ed"), fn = body.querySelector(".fn"), st = body.querySelector(".st");
  ta.value = content;
  const count = () => st.textContent = `${ta.value.length} chars · ${ta.value.split(/\n/).length} lines`;
  ta.oninput = count; count();
  body.querySelector(".toolbar").onclick = e => {
    if(e.target.closest("button")?.dataset.a !== "save") return;
    const p = fn.value.trim();
    if(!p){ SYS.notify("editor: give the file a path first"); return; }
    try{ FS.write(p, ta.value); win.setTitle("Editor — " + p); SYS.notify("saved " + p); }
    catch(err){ SYS.notify(String(err)); }
  };
}
