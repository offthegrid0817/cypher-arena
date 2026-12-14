# Body and motion credits

The data used in this project was obtained from [mocap.cs.cmu.edu](https://mocap.cs.cmu.edu/). The database was created with funding from NSF EIA-0196217.

The game uses selected, filtered and retargeted poses from anonymous motion capture sessions. Refer to the [CMU library](https://mocap.cs.cmu.edu/) for the original data and terms. Do not resell the motion data as a standalone dataset.

| Session | Movement used in the game |
| --- | --- |
| [07](https://mocap.cs.cmu.edu/search.php?subjectnumber=7) and [09](https://mocap.cs.cmu.edu/search.php?subjectnumber=9) | 07_01 walk and 09_01 run |
| [14](https://mocap.cs.cmu.edu/search.php?subjectnumber=14) | 14_01 boxing (three additional strike variations), 14_03 lateral follow-through |
| [83](https://mocap.cs.cmu.edu/search.php?subjectnumber=83) | 83_19 lateral weight shift, evaluated in Blender |
| [127](https://mocap.cs.cmu.edu/search.php?subjectnumber=127) | 127_15 turn and 127_19 running stop, evaluated in Blender |
| [124](https://mocap.cs.cmu.edu/search.php?subjectnumber=124) | 124_01 pitch, 124_03 shot, 124_07 sports swing, 124_09 disc throw, 124_11 jump, 124_12 toss, 124_13 underhand pitch |
| [128](https://mocap.cs.cmu.edu/search.php?subjectnumber=128) | 128_05 stop |
| [139](https://mocap.cs.cmu.edu/search.php?subjectnumber=139) | 139_02 weight shift |
| [144](https://mocap.cs.cmu.edu/search.php?subjectnumber=144) | 144_07 block, 144_20 jab |

The underlying continuous body surface was adapted from [Innerscene’s human base mesh with editable 53-bone rig](https://www.innerscene.com/tools/library/3d-parts/human-base-mesh-with-editable-53-bone-rig-8e7c8ab1) (CC0). The game uses a reduced surface with 42,400 body triangles, 15 deforming body joints and up to 11 extra transforms for props and cloth. Game rendering adds clothing, equipment and a fantasy silhouette. Character cards are static illustrations. Battle animation does not use an artist’s motion capture or reconstructed facial scan.

## Combat vocals

All three independent audio banks contain nonverbal acting. The edits include selection, silence trimming, equalization, level matching, short fades and encoding. Performances retain their recorded pitch and speed. The game does not use the roster artists’ voices. Credits appear in [the in-game audio credits](audio/CREDITS.txt).

| Audio bank | Performer and source | License for this audio bank |
| --- | --- | --- |
| [voice-arena.mp3](audio/voice-arena.mp3) | VoiceBosch / SoundBiter, [EFFORT SOUNDS (Male)](https://opengameart.org/content/effort-sounds-male-audio-pack) and [DAMAGE SOUNDS (Male)](https://opengameart.org/content/damage-sounds-male-audio-pack) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [voice-guard.mp3](audio/voice-guard.mp3) | kurt, [Soldier Voice Acting](https://opengameart.org/content/soldier-voice-acting), nonverbal portions of battlecries.ogg and wounded.ogg | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [voice-scout.mp3](audio/voice-scout.mp3) | Cici Fyre / cicifyre, [Female RPG Voice Starter Pack](https://opengameart.org/content/female-rpg-voice-starter-pack), Type 3 efforts, jumps and impacts | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |

## Footfalls and contact recordings

[Field bank](audio/field.mp3) uses the following [CC0](https://creativecommons.org/publicdomain/zero/1.0/) source files. The edits combine trimmed, filtered, time-scaled and level-matched layers. Each impact is mixed with an independently synthesized attack at runtime. Rebuild with `scripts/field_audio.py`.

- Fantozzi, edited by qubodup · [Grass, sand and stone footsteps](https://opengameart.org/content/fantozzis-footsteps-grasssand-stone) · the twelve FLAC takes in `Fantozzi-footsteps.7z`
- HaelDB · [Footsteps Leather, Cloth, Armor](https://opengameart.org/node/6197) · the twelve Ogg takes in `footsteps.zip`
- Peludo · [Water Splash and sand footsteps](https://opengameart.org/content/water-splash-and-sand-footsteps) · `splash1_0.wav` and `splash2_0.wav`
- Delta12 Studio · [RPG Sound Effect Pack](https://opengameart.org/content/rpg-sound-effect-pack) · `baseballbat_1.ogg` and `punch_1.ogg`


## Browser team play

### @msgpack/msgpack 2.8.0

Copyright 2019 The MessagePack Community.

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

### eventemitter3 4.0.7

The MIT License (MIT)

Copyright (c) 2014 Arnout Kazemier

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

### peerjs 1.5.5

Copyright (c) 2015 Michelle Bu and Eric Zhang, http://peerjs.com

(The MIT License)

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

### peerjs-js-binarypack 2.1.0

Copyright (c) 2012 Eric Zhang, http://binaryjs.com

(The MIT License)

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

### sdp 3.2.3

Copyright (c) 2017 Philipp Hancke

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

### webrtc-adapter 9.0.6

Copyright (c) 2014, The WebRTC project authors. All rights reserved.
Copyright (c) 2018, The adapter.js project authors. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are
met:

  * Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.

  * Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in
    the documentation and/or other materials provided with the
    distribution.

  * Neither the name of Google nor the names of its contributors may
    be used to endorse or promote products derived from this software
    without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
