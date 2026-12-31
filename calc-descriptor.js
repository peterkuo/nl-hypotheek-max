'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "nl-hypotheek-max",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "NL",
    "jurisdiction": "Netherlands (Rijksoverheid / Nibud / NHG)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "Nationale Hypotheek Garantie (NHG) & Rijksoverheid (TRHK 2026)",
    "officialUrl": "https://www.nhg.nl/consument/wat-is-nhg/voorwaarden-en-normen/",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Amsterdam",
    "sources": [
      "Nationale Hypotheek Garantie (NHG.nl) — NHG-grens 2026 (€470.000 standaard / €498.200 met energiebesparende voorzieningen; 0,4% borgtochtprovisie).",
      "Rijksoverheid — Tijdelijke regeling hypothecair krediet (TRHK 2026): 100% LTV / 106% LTV met EBV en extra leenruimte per energielabel (E-G €0; C-D €5k; A-B €10k; A+/A++ €20k; A+++ €25k; A++++ €30k; A++++ EPG €40k)."
    ],
    "exclusions": [
      "Excludes Nibud gross-income affordability (woonquote) and DUO student-loan weighting; check lender income assessment separately.",
      "Excludes transfer tax (overdrachtsbelasting), notary, valuation, and mortgage advice fees."
    ],
    "assumptions": [
      "All EUR amounts are computed in integer cents (1 EUR = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "NHG eligibility requires both propertyValueEur <= €470,000.00 and loanAmountEur <= €470,000.00 (€498,200.00 with 6% energy-saving measures)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "nl-nhg-trhk-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "nl2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "propertyValueEur",
      "type": "money",
      "min": "1",
      "max": "1000000000",
      "default": "400000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "loanAmountEur",
      "type": "money",
      "min": "0",
      "max": "1060000000",
      "default": "400000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "withEnergyMeasures",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    },
    {
      "id": "energyLabel",
      "type": "enum",
      "options": [
        "EFG",
        "CD",
        "AB",
        "A+A++",
        "A+++",
        "A++++",
        "A++++_EPG"
      ],
      "default": "AB",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "nl2026": {
      "zero": "0",
      "nhgBaseCapCents": "47000000",
      "nhgEbvCapCents": "49820000",
      "nhgFeeNum": "4",
      "nhgFeeDen": "1000",
      "bpsDen": "10000",
      "ltvStandardBps": "10000",
      "ltvEbvBps": "10600",
      "ebvValidTable": {
        "false": "1",
        "true": "1"
      },
      "ebvFlagTable": {
        "false": "0",
        "true": "1"
      },
      "energyValidTable": {
        "EFG": "1",
        "CD": "1",
        "AB": "1",
        "A+A++": "1",
        "A+++": "1",
        "A++++": "1",
        "A++++_EPG": "1"
      },
      "energyBonusCentsTable": {
        "EFG": "0",
        "CD": "500000",
        "AB": "1000000",
        "A+A++": "2000000",
        "A+++": "2500000",
        "A++++": "3000000",
        "A++++_EPG": "4000000"
      }
    }
  },
  "nodes": [
    {
      "id": "guardProperty",
      "op": "round.clamp",
      "args": [
        "$in.propertyValueEur"
      ],
      "hardMin": "1",
      "hardMax": "1000000000",
      "errorField": "propertyValueEur"
    },
    {
      "id": "guardLoan",
      "op": "round.clamp",
      "args": [
        "$in.loanAmountEur"
      ],
      "hardMin": "0",
      "hardMax": "1060000000",
      "errorField": "loanAmountEur"
    },
    {
      "id": "ebvValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.ebvValidTable",
        "$in.withEnergyMeasures"
      ]
    },
    {
      "id": "guardEbv",
      "op": "round.clamp",
      "args": [
        "$n.ebvValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "withEnergyMeasures"
    },
    {
      "id": "energyValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.energyValidTable",
        "$in.energyLabel"
      ]
    },
    {
      "id": "guardEnergy",
      "op": "round.clamp",
      "args": [
        "$n.energyValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "energyLabel"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "ebvFlagInt",
      "op": "lookup.exact",
      "args": [
        "$p.ebvFlagTable",
        "$in.withEnergyMeasures"
      ],
      "requires": [
        "$n.guardEbv"
      ]
    },
    {
      "id": "isEbv",
      "op": "logic.gt",
      "args": [
        "$n.ebvFlagInt",
        "$n.zeroVal"
      ]
    },
    {
      "id": "nhgLimitRaw",
      "op": "logic.if",
      "args": [
        "$n.isEbv",
        "$p.nhgEbvCapCents",
        "$p.nhgBaseCapCents"
      ]
    },
    {
      "id": "nhgLimitEur",
      "op": "math.add",
      "args": [
        "$n.nhgLimitRaw",
        "$p.zero"
      ]
    },
    {
      "id": "ltvCapPctRaw",
      "op": "logic.if",
      "args": [
        "$n.isEbv",
        "$p.ltvEbvBps",
        "$p.ltvStandardBps"
      ]
    },
    {
      "id": "ltvCapPctBps",
      "op": "math.add",
      "args": [
        "$n.ltvCapPctRaw",
        "$p.zero"
      ]
    },
    {
      "id": "maxLtvEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.propertyValueEur",
        "$n.ltvCapPctBps",
        "$p.bpsDen"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardProperty"
      ]
    },
    {
      "id": "ebvLtvAddonEur",
      "op": "math.sub",
      "args": [
        "$n.maxLtvEur",
        "$in.propertyValueEur"
      ],
      "requires": [
        "$n.guardProperty"
      ]
    },
    {
      "id": "ltvRatioBps",
      "op": "math.mulDivRound",
      "args": [
        "$in.loanAmountEur",
        "$p.bpsDen",
        "$in.propertyValueEur"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardProperty",
        "$n.guardLoan"
      ]
    },
    {
      "id": "ltvWithinCap",
      "op": "logic.lte",
      "args": [
        "$in.loanAmountEur",
        "$n.maxLtvEur"
      ],
      "requires": [
        "$n.guardLoan"
      ]
    },
    {
      "id": "rawLtvExcess",
      "op": "math.sub",
      "args": [
        "$in.loanAmountEur",
        "$n.maxLtvEur"
      ],
      "requires": [
        "$n.guardLoan"
      ]
    },
    {
      "id": "ltvExcessEur",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.rawLtvExcess"
      ]
    },
    {
      "id": "loanWithinNhg",
      "op": "logic.lte",
      "args": [
        "$in.loanAmountEur",
        "$n.nhgLimitEur"
      ],
      "requires": [
        "$n.guardLoan"
      ]
    },
    {
      "id": "propertyWithinNhg",
      "op": "logic.lte",
      "args": [
        "$in.propertyValueEur",
        "$p.nhgBaseCapCents"
      ],
      "requires": [
        "$n.guardProperty"
      ]
    },
    {
      "id": "propertyExceedsNhgBase",
      "op": "logic.gt",
      "args": [
        "$in.propertyValueEur",
        "$p.nhgBaseCapCents"
      ],
      "requires": [
        "$n.guardProperty"
      ]
    },
    {
      "id": "nhgEligible",
      "op": "logic.and",
      "args": [
        "$n.loanWithinNhg",
        "$n.propertyWithinNhg"
      ]
    },
    {
      "id": "rawNhgFee",
      "op": "math.mulDivRound",
      "args": [
        "$in.loanAmountEur",
        "$p.nhgFeeNum",
        "$p.nhgFeeDen"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardLoan"
      ]
    },
    {
      "id": "nhgFeeEur",
      "op": "logic.if",
      "args": [
        "$n.nhgEligible",
        "$n.rawNhgFee",
        "$n.zeroVal"
      ]
    },
    {
      "id": "rawNhgHeadroom",
      "op": "math.sub",
      "args": [
        "$n.nhgLimitEur",
        "$in.loanAmountEur"
      ],
      "requires": [
        "$n.guardLoan"
      ]
    },
    {
      "id": "clampedNhgHeadroom",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.rawNhgHeadroom"
      ]
    },
    {
      "id": "nhgHeadroomEur",
      "op": "logic.if",
      "args": [
        "$n.nhgEligible",
        "$n.clampedNhgHeadroom",
        "$n.zeroVal"
      ]
    },
    {
      "id": "rawNhgExcess",
      "op": "math.sub",
      "args": [
        "$in.loanAmountEur",
        "$n.nhgLimitEur"
      ],
      "requires": [
        "$n.guardLoan"
      ]
    },
    {
      "id": "nhgExcessEur",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.rawNhgExcess"
      ]
    },
    {
      "id": "labelBonusRaw",
      "op": "lookup.exact",
      "args": [
        "$p.energyBonusCentsTable",
        "$in.energyLabel"
      ],
      "requires": [
        "$n.guardEnergy"
      ]
    },
    {
      "id": "labelBonusEur",
      "op": "math.add",
      "args": [
        "$n.labelBonusRaw",
        "$p.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "nhgLimitEur",
      "ref": "$n.nhgLimitEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "maxLtvEur",
      "ref": "$n.maxLtvEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "ebvLtvAddonEur",
      "ref": "$n.ebvLtvAddonEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "ltvCapPctBps",
      "ref": "$n.ltvCapPctBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "ltvRatioBps",
      "ref": "$n.ltvRatioBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "ltvWithinCap",
      "ref": "$n.ltvWithinCap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "ltvExcessEur",
      "ref": "$n.ltvExcessEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "nhgEligible",
      "ref": "$n.nhgEligible",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "nhgFeeEur",
      "ref": "$n.nhgFeeEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "nhgHeadroomEur",
      "ref": "$n.nhgHeadroomEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "nhgExcessEur",
      "ref": "$n.nhgExcessEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "propertyExceedsNhgBase",
      "ref": "$n.propertyExceedsNhgBase",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "labelBonusEur",
      "ref": "$n.labelBonusEur",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
