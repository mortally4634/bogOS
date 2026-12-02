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

(window.ALGOS = window.ALGOS || {}).quick = {
  name: "quick",
  blurb: "partition around a pivot, recurse · O(n log n)",
  run(a){
    let steps = 0;
    const qs = arr => {
      if(arr.length <= 1) return arr;
      const pivot = arr[arr.length>>1], lo = [], hi = [], eq = [];
      for(const v of arr){ steps++; v < pivot ? lo.push(v) : v > pivot ? hi.push(v) : eq.push(v); }
      return [...qs(lo), ...eq, ...qs(hi)];
    };
    return { result: qs(a), steps };
  }
};
