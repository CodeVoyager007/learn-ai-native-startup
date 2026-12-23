(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.PrototypeFlow = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var MS_PER_DAY = 24 * 60 * 60 * 1000;
  var FLAG_DAYS = 90;
  var AS_OF_DATE = '22-12-2026';
  var AS_OF_ISO = '2026-12-22T00:00:00.000Z';

  // Synthetic bill shown in bill-photo.svg. All names, batches and dates are made up.
  var SYNTHETIC_BILL = {
    distributor: 'Namoona Distributor',
    shop: 'Namoona Dukan',
    billNo: 'NM-1042',
    billDate: '18-12-2026',
    lines: [
      { lineId: 'L1', medicine: 'Zentro 500mg', batch: 'ZR-2601', expiry: '06-2027', qty: 20 },
      { lineId: 'L2', medicine: 'Lumexa 650mg', batch: 'LX-118', expiry: '08-2027', qty: 15 },
      { lineId: 'L3', medicine: 'Bronchive Syrup', batch: 'BR-044', expiry: '02-2027', qty: 12 },
      { lineId: 'L4', medicine: 'DermaCalm Cream', batch: 'DC-309', expiry: '11-2027', qty: 6 },
      { lineId: 'L5', medicine: 'Ferrozin Tonic', batch: 'FZ-072', expiry: '04-2027', qty: 10 }
    ]
  };

  // One deliberate error: L3 expiry is read as 09-2027; the bill says 02-2027.
  var INITIAL_EXTRACTION = [
    { lineId: 'L1', medicine: 'Zentro 500mg', batch: 'ZR-2601', expiry: '06-2027', qty: 20 },
    { lineId: 'L2', medicine: 'Lumexa 650mg', batch: 'LX-118', expiry: '08-2027', qty: 15 },
    { lineId: 'L3', medicine: 'Bronchive Syrup', batch: 'BR-044', expiry: '09-2027', qty: 12 },
    { lineId: 'L4', medicine: 'DermaCalm Cream', batch: 'DC-309', expiry: '11-2027', qty: 6 },
    { lineId: 'L5', medicine: 'Ferrozin Tonic', batch: 'FZ-072', expiry: '04-2027', qty: 10 }
  ];

  var INITIAL_LEDGER = [
    { id: 'seed-1', medicine: 'Kalmex 650mg', batch: 'KL-231', expiry: '01-2027', qty: 8, source: 'Pehle ka stock' },
    { id: 'seed-2', medicine: 'Cofrex Syrup', batch: 'CF-091', expiry: '10-2027', qty: 5, source: 'Pehle ka stock' }
  ];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function parseExpiry(expiry) {
    var text = String(expiry || '').trim();
    var match = /^(0[1-9]|1[0-2])-(\d{4})$/.exec(text);
    if (!match) {
      return null;
    }
    var month = Number(match[1]);
    var year = Number(match[2]);
    // Day 0 of next month is the last day of this expiry month.
    return new Date(Date.UTC(year, month, 0));
  }

  function daysLeft(expiry) {
    var end = parseExpiry(expiry);
    if (!end) {
      return null;
    }
    var asOf = new Date(AS_OF_ISO);
    return Math.round((end.getTime() - asOf.getTime()) / MS_PER_DAY);
  }

  function isFlagged(expiry) {
    var left = daysLeft(expiry);
    return left !== null && left <= FLAG_DAYS;
  }

  function validateLine(line) {
    if (!line || !String(line.medicine || '').trim()) {
      return 'Dawa ka naam likhein.';
    }
    if (!String(line.batch || '').trim()) {
      return 'Batch likhein.';
    }
    if (!parseExpiry(line.expiry)) {
      return 'Expiry MM-YYYY mein likhein, misal 02-2027.';
    }
    var qty = Number(line.qty);
    if (!isFinite(qty) || Math.floor(qty) !== qty || qty < 1) {
      return 'Tadad 1 ya is se zyada poori likhein.';
    }
    return null;
  }

  function createState() {
    return {
      stage: 'start',
      lines: clone(INITIAL_EXTRACTION),
      ledger: []
    };
  }

  function sendBill(state) {
    if (!state || state.stage !== 'start') {
      return state;
    }
    return {
      stage: 'awaiting-confirm',
      lines: clone(state.lines),
      ledger: []
    };
  }

  function editLine(state, lineId, patch) {
    if (!state || state.stage !== 'awaiting-confirm') {
      return state;
    }
    if (validateLine(patch)) {
      return state;
    }
    var nextLines = state.lines.map(function (line) {
      if (line.lineId !== lineId) {
        return line;
      }
      return {
        lineId: line.lineId,
        medicine: String(patch.medicine).trim(),
        batch: String(patch.batch).trim(),
        expiry: String(patch.expiry).trim(),
        qty: Number(patch.qty)
      };
    });
    return {
      stage: state.stage,
      lines: nextLines,
      ledger: []
    };
  }

  function buildLedger(lines) {
    var entries = clone(INITIAL_LEDGER).map(function (entry) {
      entry.fromNewBill = false;
      return entry;
    });
    lines.forEach(function (line) {
      entries.push({
        id: 'bill-' + line.lineId,
        medicine: line.medicine,
        batch: line.batch,
        expiry: line.expiry,
        qty: line.qty,
        source: 'Naya bill',
        fromNewBill: true
      });
    });
    return entries.map(function (entry) {
      var left = daysLeft(entry.expiry);
      entry.daysLeft = left;
      entry.flagged = left !== null && left <= FLAG_DAYS;
      return entry;
    });
  }

  function confirmBill(state) {
    if (!state || state.stage !== 'awaiting-confirm') {
      return state;
    }
    return {
      stage: 'done',
      lines: clone(state.lines),
      ledger: buildLedger(state.lines)
    };
  }

  function ledgerGroups(ledger) {
    var flagged = [];
    var normal = [];
    (ledger || []).forEach(function (entry) {
      if (entry.flagged) {
        flagged.push(entry);
      } else {
        normal.push(entry);
      }
    });
    flagged.sort(function (a, b) { return a.daysLeft - b.daysLeft; });
    normal.sort(function (a, b) { return a.daysLeft - b.daysLeft; });
    return { flagged: flagged, normal: normal };
  }

  function reset() {
    return createState();
  }

  return {
    AS_OF_DATE: AS_OF_DATE,
    FLAG_DAYS: FLAG_DAYS,
    SYNTHETIC_BILL: clone(SYNTHETIC_BILL),
    INITIAL_EXTRACTION: clone(INITIAL_EXTRACTION),
    INITIAL_LEDGER: clone(INITIAL_LEDGER),
    createState: createState,
    sendBill: sendBill,
    editLine: editLine,
    validateLine: validateLine,
    confirmBill: confirmBill,
    daysLeft: daysLeft,
    isFlagged: isFlagged,
    ledgerGroups: ledgerGroups,
    parseExpiry: parseExpiry,
    reset: reset
  };
});
