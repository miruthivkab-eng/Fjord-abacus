// Fjord Abacus Phases (18 / 20)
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
  },
  {
    "id": 3,
    "chapter": "Chapter I: Frostbite Channels",
    "name": "Black Ice Drift",
    "description": "Pure Zero-Friction black ice! Beads glide until hitting a fjord wall, basalt rock, or another bead.",
    "rows": 3,
    "cols": 4,
    "splitRow": null,
    "frictionMode": "zero",
    "startFriction": "zero",
    "frictionInterval": 0,
    "timerSeconds": 55,
    "calvingEnabled": true,
    "calvingSeconds": 58,
    "rocks": [
      [
        0,
        2
      ],
      [
        2,
        1
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 3
      },
      {
        "row": 1,
        "col": 3,
        "val": 2
      },
      {
        "row": 2,
        "col": 3,
        "val": 4
      }
    ],
    "targets": [
      2,
      3,
      4,
      0
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [],
    "parMoves": 3
  },
  {
    "id": 4,
    "chapter": "Chapter I: Frostbite Channels",
    "name": "Narrow Gateways",
    "description": "Steer around basalt reefs in High-Friction grip while a calving iceberg sweeps through Column 3.",
    "rows": 3,
    "cols": 4,
    "splitRow": null,
    "frictionMode": "high",
    "startFriction": "high",
    "frictionInterval": 0,
    "timerSeconds": 55,
    "calvingEnabled": true,
    "calvingSeconds": 56,
    "rocks": [
      [
        1,
        2
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 2
      },
      {
        "row": 0,
        "col": 2,
        "val": 1
      },
      {
        "row": 1,
        "col": 0,
        "val": 3
      },
      {
        "row": 2,
        "col": 3,
        "val": 2
      }
    ],
    "targets": [
      2,
      5,
      0,
      1
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 2,
        "speed": 0.65,
        "startOffset": 0.3
      }
    ],
    "parMoves": 6
  },
  {
    "id": 5,
    "chapter": "Chapter I: Frostbite Channels",
    "name": "First Alternating Surge",
    "description": "Use Zero-Friction to shoot across 5 columns, then use High-Friction grip to tuck beads precisely.",
    "rows": 3,
    "cols": 5,
    "splitRow": null,
    "frictionMode": "alternating",
    "startFriction": "zero",
    "frictionInterval": 6.5,
    "timerSeconds": 55,
    "calvingEnabled": true,
    "calvingSeconds": 58,
    "rocks": [
      [
        0,
        3
      ],
      [
        2,
        1
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 3
      },
      {
        "row": 1,
        "col": 4,
        "val": 2
      },
      {
        "row": 1,
        "col": 1,
        "val": 1
      },
      {
        "row": 2,
        "col": 4,
        "val": 4
      }
    ],
    "targets": [
      1,
      0,
      7,
      2,
      0
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 2,
        "speed": 0.68,
        "startOffset": 0.5
      }
    ],
    "parMoves": 5
  },
  {
    "id": 6,
    "chapter": "Chapter II: Glacial Split",
    "name": "Twin Fjord Arms",
    "description": "Split-lane dual targets across 4 columns. Use basalt stops in Zero-Friction and watch the cycling icebergs.",
    "rows": 4,
    "cols": 4,
    "splitRow": 2,
    "frictionMode": "alternating",
    "startFriction": "zero",
    "frictionInterval": 6,
    "timerSeconds": 52,
    "calvingEnabled": true,
    "calvingSeconds": 54,
    "rocks": [
      [
        0,
        3
      ],
      [
        3,
        0
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 2
      },
      {
        "row": 1,
        "col": 3,
        "val": 3
      },
      {
        "row": 2,
        "col": 0,
        "val": 4
      },
      {
        "row": 3,
        "col": 3,
        "val": 1
      }
    ],
    "targets": null,
    "upperTargets": [
      3,
      0,
      2,
      0
    ],
    "lowerTargets": [
      0,
      1,
      0,
      4
    ],
    "icebergs": [
      {
        "col": 1,
        "speed": 0.62,
        "startOffset": 0
      },
      {
        "col": 2,
        "speed": 0.62,
        "startOffset": 0.5
      }
    ],
    "parMoves": 4
  },
  {
    "id": 7,
    "chapter": "Chapter II: Glacial Split",
    "name": "Mirror Ice Slalom",
    "description": "Pure Zero-Friction! Stack beads against each other to stop in exact target columns.",
    "rows": 3,
    "cols": 5,
    "splitRow": null,
    "frictionMode": "zero",
    "startFriction": "zero",
    "frictionInterval": 0,
    "timerSeconds": 50,
    "calvingEnabled": true,
    "calvingSeconds": 52,
    "rocks": [
      [
        0,
        4
      ],
      [
        1,
        0
      ],
      [
        2,
        3
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 3
      },
      {
        "row": 0,
        "col": 2,
        "val": 2
      },
      {
        "row": 1,
        "col": 2,
        "val": 1
      },
      {
        "row": 2,
        "col": 0,
        "val": 4
      }
    ],
    "targets": [
      0,
      0,
      7,
      2,
      1
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 1,
        "speed": 0.7,
        "startOffset": 0.4
      }
    ],
    "parMoves": 4
  },
  {
    "id": 8,
    "chapter": "Chapter II: Glacial Split",
    "name": "Ledger Under Pressure",
    "description": "Heavier rune counters and 5.5s friction alternations across a reef-studded channel.",
    "rows": 4,
    "cols": 4,
    "splitRow": null,
    "frictionMode": "alternating",
    "startFriction": "high",
    "frictionInterval": 5.5,
    "timerSeconds": 48,
    "calvingEnabled": true,
    "calvingSeconds": 50,
    "rocks": [
      [
        0,
        1
      ],
      [
        2,
        2
      ],
      [
        3,
        0
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 2,
        "val": 4
      },
      {
        "row": 1,
        "col": 3,
        "val": 2
      },
      {
        "row": 2,
        "col": 0,
        "val": 3
      },
      {
        "row": 3,
        "col": 3,
        "val": 5
      }
    ],
    "targets": [
      2,
      8,
      0,
      4
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 2,
        "speed": 0.78,
        "startOffset": 0.2
      }
    ],
    "parMoves": 5
  },
  {
    "id": 9,
    "chapter": "Chapter II: Glacial Split",
    "name": "Split Channel Crossfire",
    "description": "Dual-target split lanes across 5 columns with two counter-drifting calving icebergs.",
    "rows": 4,
    "cols": 5,
    "splitRow": 2,
    "frictionMode": "alternating",
    "startFriction": "high",
    "frictionInterval": 5.5,
    "timerSeconds": 50,
    "calvingEnabled": true,
    "calvingSeconds": 52,
    "rocks": [
      [
        0,
        2
      ],
      [
        1,
        4
      ],
      [
        2,
        0
      ],
      [
        3,
        3
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 3
      },
      {
        "row": 0,
        "col": 4,
        "val": 2
      },
      {
        "row": 1,
        "col": 0,
        "val": 1
      },
      {
        "row": 2,
        "col": 4,
        "val": 4
      },
      {
        "row": 3,
        "col": 0,
        "val": 2
      }
    ],
    "targets": null,
    "upperTargets": [
      0,
      3,
      0,
      3,
      0
    ],
    "lowerTargets": [
      0,
      4,
      2,
      0,
      0
    ],
    "icebergs": [
      {
        "col": 1,
        "speed": 0.72,
        "startOffset": 0
      },
      {
        "col": 3,
        "speed": 0.72,
        "startOffset": 0.55
      }
    ],
    "parMoves": 6
  },
  {
    "id": 10,
    "chapter": "Chapter II: Glacial Split",
    "name": "Glacier Lockout",
    "description": "Tighter 46s Ledger Lock! Ride the initial Zero-Friction glide before rooms shift to packed frost.",
    "rows": 4,
    "cols": 5,
    "splitRow": null,
    "frictionMode": "alternating",
    "startFriction": "zero",
    "frictionInterval": 5,
    "timerSeconds": 46,
    "calvingEnabled": true,
    "calvingSeconds": 48,
    "rocks": [
      [
        0,
        4
      ],
      [
        1,
        1
      ],
      [
        2,
        3
      ],
      [
        3,
        0
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 5
      },
      {
        "row": 1,
        "col": 4,
        "val": 2
      },
      {
        "row": 2,
        "col": 0,
        "val": 3
      },
      {
        "row": 3,
        "col": 4,
        "val": 4
      }
    ],
    "targets": [
      3,
      4,
      0,
      7,
      0
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 2,
        "speed": 0.85,
        "startOffset": 0.25
      }
    ],
    "parMoves": 6
  },
  {
    "id": 11,
    "chapter": "Chapter III: Calving Narrows",
    "name": "Shattered Reef",
    "description": "Scattered basalt outcrops create tight abacus pockets. Coordinate two counters on Row 1.",
    "rows": 4,
    "cols": 5,
    "splitRow": null,
    "frictionMode": "alternating",
    "startFriction": "high",
    "frictionInterval": 5,
    "timerSeconds": 48,
    "calvingEnabled": true,
    "calvingSeconds": 50,
    "rocks": [
      [
        0,
        2
      ],
      [
        2,
        0
      ],
      [
        3,
        4
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 2
      },
      {
        "row": 1,
        "col": 0,
        "val": 3
      },
      {
        "row": 1,
        "col": 4,
        "val": 4
      },
      {
        "row": 2,
        "col": 4,
        "val": 1
      },
      {
        "row": 3,
        "col": 0,
        "val": 5
      }
    ],
    "targets": [
      2,
      0,
      9,
      0,
      4
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 1,
        "speed": 0.78,
        "startOffset": 0.1
      },
      {
        "col": 3,
        "speed": 0.78,
        "startOffset": 0.6
      }
    ],
    "parMoves": 6
  },
  {
    "id": 12,
    "chapter": "Chapter III: Calving Narrows",
    "name": "Dual-Ledger Gauntlet",
    "description": "Split lanes with 6 beads and rapid 5s friction alternations under a 45s Ledger Lock.",
    "rows": 4,
    "cols": 5,
    "splitRow": 2,
    "frictionMode": "alternating",
    "startFriction": "zero",
    "frictionInterval": 5,
    "timerSeconds": 45,
    "calvingEnabled": true,
    "calvingSeconds": 46,
    "rocks": [
      [
        0,
        3
      ],
      [
        1,
        0
      ],
      [
        2,
        4
      ],
      [
        3,
        1
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 3
      },
      {
        "row": 1,
        "col": 4,
        "val": 2
      },
      {
        "row": 1,
        "col": 2,
        "val": 4
      },
      {
        "row": 2,
        "col": 0,
        "val": 5
      },
      {
        "row": 3,
        "col": 4,
        "val": 1
      },
      {
        "row": 3,
        "col": 2,
        "val": 2
      }
    ],
    "targets": null,
    "upperTargets": [
      0,
      4,
      3,
      2,
      0
    ],
    "lowerTargets": [
      0,
      5,
      0,
      2,
      1
    ],
    "icebergs": [
      {
        "col": 2,
        "speed": 0.85,
        "startOffset": 0.35
      }
    ],
    "parMoves": 6
  },
  {
    "id": 13,
    "chapter": "Chapter III: Calving Narrows",
    "name": "Tidal Ice Lock",
    "description": "Pure Zero-Friction! Use bead-to-bead collisions on Row 0 and basalt stops to anchor counters.",
    "rows": 4,
    "cols": 5,
    "splitRow": null,
    "frictionMode": "zero",
    "startFriction": "zero",
    "frictionInterval": 0,
    "timerSeconds": 45,
    "calvingEnabled": true,
    "calvingSeconds": 47,
    "rocks": [
      [
        0,
        4
      ],
      [
        1,
        1
      ],
      [
        2,
        4
      ],
      [
        3,
        1
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 2
      },
      {
        "row": 0,
        "col": 2,
        "val": 3
      },
      {
        "row": 1,
        "col": 4,
        "val": 4
      },
      {
        "row": 2,
        "col": 0,
        "val": 1
      },
      {
        "row": 3,
        "col": 4,
        "val": 5
      }
    ],
    "targets": [
      0,
      0,
      11,
      4,
      0
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 1,
        "speed": 0.75,
        "startOffset": 0
      },
      {
        "col": 3,
        "speed": 0.75,
        "startOffset": 0.5
      }
    ],
    "parMoves": 5
  },
  {
    "id": 14,
    "chapter": "Chapter III: Calving Narrows",
    "name": "Frostbite Relay",
    "description": "6-column wide fjord channel! High-speed Zero-Friction glides paired with 4.5s High-Friction fine-tuning.",
    "rows": 4,
    "cols": 6,
    "splitRow": null,
    "frictionMode": "alternating",
    "startFriction": "high",
    "frictionInterval": 4.5,
    "timerSeconds": 48,
    "calvingEnabled": true,
    "calvingSeconds": 50,
    "rocks": [
      [
        0,
        3
      ],
      [
        1,
        1
      ],
      [
        2,
        4
      ],
      [
        3,
        2
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 4
      },
      {
        "row": 0,
        "col": 5,
        "val": 2
      },
      {
        "row": 1,
        "col": 5,
        "val": 3
      },
      {
        "row": 2,
        "col": 0,
        "val": 5
      },
      {
        "row": 3,
        "col": 5,
        "val": 1
      }
    ],
    "targets": [
      0,
      5,
      4,
      4,
      2,
      0
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 2,
        "speed": 0.82,
        "startOffset": 0.15
      },
      {
        "col": 4,
        "speed": 0.82,
        "startOffset": 0.65
      }
    ],
    "parMoves": 6
  },
  {
    "id": 15,
    "chapter": "Chapter III: Calving Narrows",
    "name": "Twin-Channel Crunch",
    "description": "6-column split-lane crunch! Calving tide closes fast—balance both ledgers before 44s expires.",
    "rows": 4,
    "cols": 6,
    "splitRow": 2,
    "frictionMode": "alternating",
    "startFriction": "zero",
    "frictionInterval": 4.5,
    "timerSeconds": 44,
    "calvingEnabled": true,
    "calvingSeconds": 45,
    "rocks": [
      [
        0,
        4
      ],
      [
        1,
        1
      ],
      [
        2,
        2
      ],
      [
        3,
        5
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 3
      },
      {
        "row": 1,
        "col": 5,
        "val": 4
      },
      {
        "row": 1,
        "col": 2,
        "val": 1
      },
      {
        "row": 2,
        "col": 5,
        "val": 2
      },
      {
        "row": 3,
        "col": 0,
        "val": 5
      },
      {
        "row": 3,
        "col": 3,
        "val": 2
      }
    ],
    "targets": null,
    "upperTargets": [
      0,
      0,
      0,
      4,
      4,
      0
    ],
    "lowerTargets": [
      0,
      0,
      5,
      2,
      2,
      0
    ],
    "icebergs": [
      {
        "col": 1,
        "speed": 0.86,
        "startOffset": 0.2
      },
      {
        "col": 3,
        "speed": 0.86,
        "startOffset": 0.7
      }
    ],
    "parMoves": 6
  },
  {
    "id": 16,
    "chapter": "Chapter IV: Elder Fjord Ledger",
    "name": "Deep Current Abacus",
    "description": "5-row deep fjord rig with interleaved basalt islands and 4.5s alternating friction.",
    "rows": 5,
    "cols": 5,
    "splitRow": null,
    "frictionMode": "alternating",
    "startFriction": "high",
    "frictionInterval": 4.5,
    "timerSeconds": 48,
    "calvingEnabled": true,
    "calvingSeconds": 50,
    "rocks": [
      [
        0,
        2
      ],
      [
        1,
        4
      ],
      [
        2,
        0
      ],
      [
        3,
        3
      ],
      [
        4,
        1
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 3
      },
      {
        "row": 1,
        "col": 0,
        "val": 2
      },
      {
        "row": 2,
        "col": 4,
        "val": 4
      },
      {
        "row": 3,
        "col": 0,
        "val": 5
      },
      {
        "row": 4,
        "col": 4,
        "val": 1
      },
      {
        "row": 4,
        "col": 2,
        "val": 3
      }
    ],
    "targets": [
      0,
      7,
      7,
      3,
      1
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 1,
        "speed": 0.88,
        "startOffset": 0
      },
      {
        "col": 3,
        "speed": 0.88,
        "startOffset": 0.5
      }
    ],
    "parMoves": 7
  },
  {
    "id": 17,
    "chapter": "Chapter IV: Elder Fjord Ledger",
    "name": "Slick Horizon",
    "description": "Pure Zero-Friction 5x5 master glide! Every bead must use a rock or sibling bead as its brake.",
    "rows": 5,
    "cols": 5,
    "splitRow": null,
    "frictionMode": "zero",
    "startFriction": "zero",
    "frictionInterval": 0,
    "timerSeconds": 45,
    "calvingEnabled": true,
    "calvingSeconds": 47,
    "rocks": [
      [
        0,
        3
      ],
      [
        1,
        1
      ],
      [
        2,
        4
      ],
      [
        3,
        0
      ],
      [
        4,
        2
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 2
      },
      {
        "row": 0,
        "col": 1,
        "val": 3
      },
      {
        "row": 1,
        "col": 4,
        "val": 5
      },
      {
        "row": 2,
        "col": 0,
        "val": 3
      },
      {
        "row": 3,
        "col": 4,
        "val": 4
      },
      {
        "row": 4,
        "col": 0,
        "val": 1
      },
      {
        "row": 4,
        "col": 4,
        "val": 2
      }
    ],
    "targets": [
      0,
      7,
      8,
      5,
      0
    ],
    "upperTargets": null,
    "lowerTargets": null,
    "icebergs": [
      {
        "col": 2,
        "speed": 0.9,
        "startOffset": 0.3
      }
    ],
    "parMoves": 7
  },
  {
    "id": 18,
    "chapter": "Chapter IV: Elder Fjord Ledger",
    "name": "Split-Fjord Bastion",
    "description": "Dual-target 6-column bastion with rapid 4s room shifts and triple iceberg patrols.",
    "rows": 4,
    "cols": 6,
    "splitRow": 2,
    "frictionMode": "alternating",
    "startFriction": "high",
    "frictionInterval": 4,
    "timerSeconds": 45,
    "calvingEnabled": true,
    "calvingSeconds": 46,
    "rocks": [
      [
        0,
        2
      ],
      [
        1,
        5
      ],
      [
        2,
        0
      ],
      [
        3,
        4
      ]
    ],
    "beads": [
      {
        "row": 0,
        "col": 0,
        "val": 4
      },
      {
        "row": 0,
        "col": 5,
        "val": 2
      },
      {
        "row": 1,
        "col": 0,
        "val": 3
      },
      {
        "row": 1,
        "col": 3,
        "val": 1
      },
      {
        "row": 2,
        "col": 5,
        "val": 5
      },
      {
        "row": 3,
        "col": 0,
        "val": 2
      },
      {
        "row": 3,
        "col": 2,
        "val": 3
      }
    ],
    "targets": null,
    "upperTargets": [
      0,
      4,
      3,
      2,
      1,
      0
    ],
    "lowerTargets": [
      0,
      2,
      5,
      3,
      0,
      0
    ],
    "icebergs": [
      {
        "col": 1,
        "speed": 0.88,
        "startOffset": 0.1
      },
      {
        "col": 3,
        "speed": 0.88,
        "startOffset": 0.45
      },
      {
        "col": 4,
        "speed": 0.88,
        "startOffset": 0.8
      }
    ],
    "parMoves": 8
  }
];
