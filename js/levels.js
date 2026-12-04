// Fjord Abacus Phases (2 / 20)
window.FJORD_LEVELS = [
  {
    "id": 1,
    "chapter": "Chapter I: Frostbite Channels",
    "name": "Controlled Tutorial",
    "description": "Master basic abacus alignment: slide beads 1 slot at a time (High Friction) to balance every column sum before the ledger locks.",
    "rows": 2,
    "cols": 4,
    "splitRow": null,
    "frictionMode": "high",
    "startFriction": "high",
    "frictionInterval": 0,
    "timerSeconds": 75,
    "calvingEnabled": false,
    "calvingSeconds": 999,
    "rocks": [],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 2
      },
      {
        "row": 1,
        "col": 1,
        "val": 3
      },
      {
        "row": 1,
        "col": 2,
        "val": 1
      }
    ],
    "targets": [
      3,
      0,
      2,
      1
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [],
    "parMoves": 4
  },
  {
    "id": 2,
    "chapter": "Chapter I: Frostbite Channels",
    "name": "Dual-Target Split Narrows",
    "description": "Split-lane fjord! Balance BOTH Upper & Lower column sums while rooms alternate High/Zero friction and a calving iceberg patrols Column 3.",
    "rows": 4,
    "cols": 4,
    "splitRow": 2,
    "frictionMode": "alternating",
    "startFriction": "high",
    "frictionInterval": 6,
    "timerSeconds": 50,
    "calvingEnabled": true,
    "calvingSeconds": 52,
    "rocks": [
      [
        0,
        0
      ],
      [
        3,
        2
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 1,
        "val": 2
      },
      {
        "row": 1,
        "col": 0,
        "val": 1
      },
      {
        "row": 1,
        "col": 3,
        "val": 3
      },
      {
        "row": 2,
        "col": 1,
        "val": 2
      },
      {
        "row": 3,
        "col": 0,
        "val": 4
      }
    ],
    "targets": null,
    "upperTargets": [
      0,
      1,
      0,
      5
    ],
    "lowerTargets": [
      0,
      4,
      0,
      2
    ],
    "icebergs": [
      {
        "col": 2,
        "speed": 0.72,
        "startOffset": 0.1
      }
    ],
    "parMoves": 5
  }
];
