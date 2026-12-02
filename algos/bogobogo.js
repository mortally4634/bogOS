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

(window.ALGOS = window.ALGOS || {}).bogobogo = {
  name: "bogobogo",
  blurb: "bogo-sort every prefix before each check · O(n! ^ something cruel)",
  run(a){
    const CAP = 40000;              // it will hit this. that is the point.
    let steps = 0, gaveUp = false;
    const ok = x => x.every((v,i) => i===0 || x[i-1] <= v);
    const shuf = x => { for(let i=x.length-1;i>0;i--){ const j=(Math.random()*(i+1))|0; [x[i],x[j]]=[x[j],x[i]]; } };
    const bbs = list => {
      if(gaveUp || list.length <= 1) return list.slice();
      let c = list.slice();
      while(true){
        if(++steps > CAP){ gaveUp = true; return c; }
        c = [...bbs(c.slice(0, c.length-1)), c[c.length-1]]; // "sort" the prefix, then look at the last
        if(ok(c)) return c;
        shuf(c);
      }
    };
    const result = bbs(a.slice());
    return { result, steps, gaveUp };
  }
};
