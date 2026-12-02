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

(window.ALGOS = window.ALGOS || {}).insertion = {
  name: "insertion",
  blurb: "slot each file into place · O(n²), fast when near-sorted",
  run(a){
    let steps = 0;
    for(let i=1;i<a.length;i++){
      const key = a[i]; let j = i-1;
      while(j>=0 && a[j] > key){ steps++; a[j+1]=a[j]; j--; }
      a[j+1] = key; steps++;
    }
    return { result: a, steps };
  }
};
