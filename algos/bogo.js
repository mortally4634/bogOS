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

(window.ALGOS = window.ALGOS || {}).bogo = {
  name: "bogo",
  blurb: "shuffle at random, check, repeat · O(n·n!)",
  run(a){
    const CAP = 200000, ok = x => x.every((v,i) => i===0 || x[i-1] <= v);
    let steps = 0;
    while(!ok(a)){
      if(steps >= CAP) return { result: a, steps, gaveUp: true };
      for(let i=a.length-1;i>0;i--){ const j=(Math.random()*(i+1))|0; [a[i],a[j]]=[a[j],a[i]]; }
      steps++;
    }
    return { result: a, steps };
  }
};
