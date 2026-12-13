# Body and motion credits

The data used in this project was obtained from [mocap.cs.cmu.edu](https://mocap.cs.cmu.edu/). The database was created with funding from NSF EIA-0196217.

The game uses selected, filtered and retargeted poses from anonymous motion capture sessions. Refer to the [CMU library](https://mocap.cs.cmu.edu/) for the original data and terms. Do not resell the motion data as a standalone dataset.

| Session | Movement used in the game |
| --- | --- |
| [07](https://mocap.cs.cmu.edu/search.php?subjectnumber=7) and [09](https://mocap.cs.cmu.edu/search.php?subjectnumber=9) | 07_01 walk and 09_01 run |
| [14](https://mocap.cs.cmu.edu/search.php?subjectnumber=14) | 14_01 boxing |
| [124](https://mocap.cs.cmu.edu/search.php?subjectnumber=124) | 124_07 sports swing, 124_11 jump, 124_12 toss |
| [128](https://mocap.cs.cmu.edu/search.php?subjectnumber=128) | 128_05 stop |
| [139](https://mocap.cs.cmu.edu/search.php?subjectnumber=139) | 139_02 weight shift |
| [144](https://mocap.cs.cmu.edu/search.php?subjectnumber=144) | 144_07 block |

The underlying continuous body surface was adapted from [Innerscene’s human base mesh with editable 53-bone rig](https://www.innerscene.com/tools/library/3d-parts/human-base-mesh-with-editable-53-bone-rig-8e7c8ab1) (CC0). The game uses a reduced surface with 42,400 body triangles, 15 deforming body joints and up to 11 extra transforms for props and cloth. Game rendering adds clothing, equipment and a fantasy silhouette. Character cards are static illustrations. Battle animation does not use an artist’s motion capture or reconstructed facial scan.

## Combat vocals

All three independent audio banks contain nonverbal acting. The edits include selection, silence trimming, equalization, level matching, short fades and encoding. Performances retain their recorded pitch and speed. The game does not use the roster artists’ voices. Credits appear in [the in-game audio credits](audio/CREDITS.txt).

| Audio bank | Performer and source | License for this audio bank |
| --- | --- | --- |
| [voice-arena.mp3](audio/voice-arena.mp3) | VoiceBosch / SoundBiter, [EFFORT SOUNDS (Male)](https://opengameart.org/content/effort-sounds-male-audio-pack) and [DAMAGE SOUNDS (Male)](https://opengameart.org/content/damage-sounds-male-audio-pack) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [voice-guard.mp3](audio/voice-guard.mp3) | kurt, [Soldier Voice Acting](https://opengameart.org/content/soldier-voice-acting), nonverbal portions of battlecries.ogg and wounded.ogg | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [voice-scout.mp3](audio/voice-scout.mp3) | Cici Fyre / cicifyre, [Female RPG Voice Starter Pack](https://opengameart.org/content/female-rpg-voice-starter-pack), Type 3 efforts, jumps and impacts | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
