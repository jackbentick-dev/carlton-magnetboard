// ============================================================
// carlton-magnetboard: DATA FILE
// ============================================================
// All season data lives here so weekly updates never touch the
// app code. Edit this file to add new rounds, stats or players.
// Loaded before app.js as a plain script (globals shared).
// ============================================================

// ------------------- CARLTON_PLAYERS (46-man 2026 list) -------------------
    // Numbers, heights, DOBs and aflId (Champion Data id, = photo id) checked against the official
    // AFL squad API on 27 Oct 2026: aflapi.afl.com.au/afl/v2/squads?teamId=5&compSeasonId=85.
    // Positions are the board's own DEF/MID/RUCK/FWD call, cross-checked with 2026 match roles.
    const CARLTON_PLAYERS = [
      { id: 1, number: 9, name: 'Patrick Cripps', height: 195, dob: '1995-03-18', position: 'MID', captain: true, aflId: 'CD_I990704' },
      { id: 2, number: 18, name: 'Sam Walsh', height: 184, dob: '2000-07-02', position: 'MID', aflId: 'CD_I1006094' },
      { id: 3, number: 23, name: 'Jacob Weitering', height: 195, dob: '1997-11-23', position: 'DEF', aflId: 'CD_I993832' },
      { id: 4, number: 10, name: 'Harry McKay', height: 200, dob: '1997-12-24', position: 'FWD', aflId: 'CD_I1000953' },
      { id: 5, number: 29, name: 'George Hewett', height: 187, dob: '1995-12-29', position: 'MID', aflId: 'CD_I294036' },
      { id: 6, number: 2, name: 'Lachlan Cowan', height: 188, dob: '2004-12-01', position: 'DEF', aflId: 'CD_I1021353' },
      { id: 7, number: 4, name: 'Oliver Hollands', height: 184, dob: '2004-01-16', position: 'DEF', aflId: 'CD_I1023495' },
      { id: 8, number: 11, name: 'Mitch McGovern', height: 190, dob: '1994-10-11', position: 'FWD', aflId: 'CD_I297255' },
      { id: 9, number: 15, name: 'Billy Wilson', height: 183, dob: '2005-06-16', position: 'DEF', aflId: 'CD_I1027678' },
      { id: 10, number: 22, name: "Harry O'Farrell", height: 197, dob: '2006-05-03', position: 'DEF', aflId: 'CD_I1028526' },
      { id: 11, number: 24, name: 'Nic Newman', height: 186, dob: '1993-01-15', position: 'DEF', aflId: 'CD_I297907' },
      { id: 12, number: 26, name: 'Nick Haynes', height: 192, dob: '1992-05-18', position: 'DEF', aflId: 'CD_I295265' },
      { id: 13, number: 28, name: 'Harry Charleson', height: 182, dob: '2006-06-26', position: 'DEF', aflId: 'CD_I1028496' },
      { id: 14, number: 32, name: 'Matthew Carroll', height: 190, dob: '2005-11-28', position: 'MID', aflId: 'CD_I1027964' },
      { id: 15, number: 33, name: 'Lewis Young', height: 202, dob: '1998-12-20', position: 'DEF', aflId: 'CD_I997316' },
      { id: 16, number: 34, name: 'Rob Monahan', height: 189, dob: '2004-06-29', position: 'DEF', aflId: 'CD_I1035129' },
      { id: 17, number: 35, name: 'Harry Dean', height: 193, dob: '2007-11-13', position: 'DEF', aflId: 'CD_I1033084' },
      { id: 18, number: 37, name: 'Jordan Boyd', height: 182, dob: '1998-09-22', position: 'DEF', aflId: 'CD_I1002795' },
      { id: 19, number: 41, name: 'Matt Duffy', height: 194, dob: '2004-01-02', position: 'DEF', aflId: 'CD_I1039720' },
      { id: 20, number: 42, name: 'Adam Saad', height: 178, dob: '1994-07-23', position: 'DEF', aflId: 'CD_I295461' },
      { id: 21, number: 5, name: 'Adam Cerra', height: 188, dob: '1999-10-07', position: 'MID', aflId: 'CD_I1002239' },
      { id: 22, number: 7, name: 'Jagga Smith', height: 182, dob: '2006-01-28', position: 'MID', aflId: 'CD_I1028515' },
      { id: 23, number: 13, name: 'Blake Acres', height: 193, dob: '1995-10-07', position: 'MID', aflId: 'CD_I296294' },
      { id: 24, number: 14, name: 'Oliver Florent', height: 184, dob: '1998-07-22', position: 'DEF',  aflId: 'CD_I998103' },
      { id: 25, number: 16, name: 'Ben Camporeale', height: 186, dob: '2006-07-21', position: 'MID', aflId: 'CD_I1027282' },
      { id: 26, number: 21, name: 'Lucas Camporeale', height: 184, dob: '2006-07-21', position: 'MID', aflId: 'CD_I1022452' },
      { id: 27, number: 30, name: 'Jack Ison', height: 190, dob: '2007-03-26', position: 'FWD', aflId: 'CD_I1033066' },
      { id: 28, number: 31, name: 'Campbell Chesser', height: 186, dob: '2003-04-27', position: 'MID',  aflId: 'CD_I1017057' },
      { id: 29, number: 36, name: 'Cooper Lord', height: 184, dob: '2005-03-20', position: 'MID', aflId: 'CD_I1032108' },
      { id: 30, number: 46, name: 'Matthew Cottrell', height: 184, dob: '2000-02-29', position: 'FWD', aflId: 'CD_I1008154' },
      { id: 31, number: 25, name: 'Liam Reidy', height: 204, dob: '2000-06-14', position: 'RUCK',  aflId: 'CD_I1023346' },
      { id: 32, number: 27, name: 'Marc Pittonet', height: 202, dob: '1996-06-03', position: 'RUCK', aflId: 'CD_I298290' },
      { id: 33, number: 3, name: 'Jesse Motlop', height: 180, dob: '2003-11-23', position: 'FWD', aflId: 'CD_I1017700' },
      { id: 34, number: 6, name: 'Zac Williams', height: 186, dob: '1994-09-20', position: 'DEF', aflId: 'CD_I294685' },
      { id: 35, number: 8, name: 'Lachie Fogarty', height: 180, dob: '1999-04-01', position: 'FWD', aflId: 'CD_I1002228' },
      { id: 36, number: 12, name: 'Ben Ainsworth', height: 178, dob: '1998-02-10', position: 'FWD',  aflId: 'CD_I998130' },
      { id: 37, number: 17, name: 'Brodie Kemp', height: 192, dob: '2001-05-01', position: 'FWD', aflId: 'CD_I1009241' },
      { id: 38, number: 19, name: 'Will Hayward', height: 186, dob: '1998-10-26', position: 'FWD',  aflId: 'CD_I997100' },
      { id: 39, number: 39, name: 'Talor Byrne', height: 174, dob: '2007-11-14', position: 'FWD', aflId: 'CD_I1036426' },
      { id: 40, number: 40, name: "Hudson O'Keeffe", height: 202, dob: '2004-12-16', position: 'RUCK', aflId: 'CD_I1023489' },
      { id: 41, number: 43, name: 'Ashton Moir', height: 188, dob: '2005-04-15', position: 'FWD', aflId: 'CD_I1020097' },
      { id: 42, number: 44, name: 'Francis Evans', height: 182, dob: '2001-08-23', position: 'FWD', aflId: 'CD_I1017255' },
      { id: 43, number: 45, name: 'Flynn Young', height: 181, dob: '2002-02-03', position: 'FWD', aflId: 'CD_I1020877' },
      { id: 44, number: 20, name: 'Elijah Hollands', height: 189, dob: '2002-04-25', position: 'MID', aflId: 'CD_I1012862' },
      { id: 45, number: 47, name: 'Wade Derksen', height: 195, dob: '2001-06-18', position: 'DEF', aflId: 'CD_I1016140' },
      { id: 46, number: 38, name: 'Flynn Riley', height: 209, dob: '2004-04-05', position: 'RUCK', aflId: 'CD_I1027903' },
    ];

// ------------------- FIXTURE_2026 -------------------
    const FIXTURE_2026 = [
      { round: 'OR', date: 'Thu Mar 5', time: '7:30pm', opponent: 'Sydney', venue: 'SCG', home: false, played: true },
      { round: 'R1', date: 'Thu Mar 12', time: '7:30pm', opponent: 'Richmond', venue: 'MCG', home: true, played: true },
      { round: 'R2', date: '', time: '', opponent: 'BYE', venue: '', home: null },
      { round: 'R3', date: 'Sun Mar 29', time: '3:15pm', opponent: 'Melbourne', venue: 'MCG', home: true, played: true },
      { round: 'R4', date: 'Fri Apr 3', time: '3:15pm', opponent: 'North Melbourne', venue: 'Marvel', home: false, tag: 'Good Friday', played: true },
      { round: 'R5', date: 'Thu Apr 9', time: '7:40pm', opponent: 'Adelaide', venue: 'Adelaide Oval', home: false, tag: 'Gather Round', played: true },
      { round: 'R6', date: 'Thu Apr 16', time: '7:30pm', opponent: 'Collingwood', venue: 'MCG', home: true, played: true },
      { round: 'R7', date: 'Sat Apr 25', time: '8:15pm', opponent: 'Fremantle', venue: 'Optus Stadium', home: false, played: true },
      { round: 'R8', date: 'Sat May 2', time: '7:35pm', opponent: 'St Kilda', venue: 'Marvel', home: true, played: true },
      { round: 'R9', date: 'Fri May 8', time: '7:30pm', opponent: 'Brisbane', venue: 'Gabba', home: false, played: true },
      { round: 'R10', date: 'Sat May 16', time: '7:35pm', opponent: 'Western Bulldogs', venue: 'Marvel', home: true, played: true },
      { round: 'R11', date: 'Sat May 23', time: '7:35pm', opponent: 'Port Adelaide', venue: 'Adelaide Oval', home: false, played: true },
      { round: 'R12', date: 'Fri May 29', time: '7:40pm', opponent: 'Geelong', venue: 'MCG', home: true, played: true },
      { round: 'R13', date: 'Sun Jun 7', time: '7:20pm', opponent: 'Essendon', venue: 'MCG', home: false, played: true },
      { round: 'R14', date: '', time: '', opponent: 'BYE', venue: '', home: null },
      { round: 'R15', date: 'Sat Jun 20', time: '4:15pm', opponent: 'GWS', venue: 'ENGIE Stadium', home: false, played: true },
      { round: 'R16', date: 'Sat Jun 27', time: '1:45pm', opponent: 'West Coast', venue: 'Marvel', home: true, played: true },
      { round: 'R17', date: 'Sat Jul 4', time: '7:30pm', opponent: 'Richmond', venue: 'MCG', home: false, played: true },
      { round: 'R18', date: 'Sat Jul 11', time: '7:35pm', opponent: 'Hawthorn', venue: 'MCG', home: true },
      { round: 'R19', date: 'Sat Jul 18', time: '7:35pm', opponent: 'Collingwood', venue: 'MCG', home: false },
      { round: 'R20', date: 'Sat Jul 25', time: '1:05pm', opponent: 'Gold Coast', venue: 'Marvel', home: true },
      { round: 'R21', date: 'Sat Aug 1', time: '7:40pm', opponent: 'Brisbane', venue: 'Marvel', home: true },
      { round: 'R22', date: 'Sun Aug 9', time: '7:20pm', opponent: 'St Kilda', venue: 'Marvel', home: false },
      { round: 'R23', date: 'Sun Aug 16', time: '3:15pm', opponent: 'Western Bulldogs', venue: 'Marvel', home: false, played: true },
      { round: 'R24', date: 'Sat Aug 22', time: '1:15pm', opponent: 'Fremantle', venue: 'Marvel', home: true, played: true },
      { round: 'R25', date: 'Sat Aug 29', time: '7:35pm', opponent: 'Melbourne', venue: 'MCG', home: false, played: true },
      { round: 'R26', date: 'Fri Sep 4', time: '7:40pm', opponent: 'Geelong', venue: 'MCG', home: false, tag: 'Elimination Final', played: true },
    ];

// ------------------- AFL club colours -------------------
    // AFL Club colors and abbreviations
    const AFL_CLUBS = {
      'Adelaide': { primary: '#002B5C', secondary: '#FFD200', abbr: 'ADL' },
      'Brisbane': { primary: '#A30046', secondary: '#0054A4', abbr: 'BRI' },
      'Carlton': { primary: '#0E1E2D', secondary: '#FFFFFF', abbr: 'CAR' },
      'Collingwood': { primary: '#000000', secondary: '#FFFFFF', abbr: 'COL' },
      'Essendon': { primary: '#CC2031', secondary: '#000000', abbr: 'ESS' },
      'Fremantle': { primary: '#2A0D45', secondary: '#FFFFFF', abbr: 'FRE' },
      'Geelong': { primary: '#001F3D', secondary: '#FFFFFF', abbr: 'GEE' },
      'Gold Coast': { primary: '#D72332', secondary: '#F5BD42', abbr: 'GCS' },
      'GWS': { primary: '#F15C22', secondary: '#1C1C1C', abbr: 'GWS' },
      'Hawthorn': { primary: '#4D2004', secondary: '#F9B220', abbr: 'HAW' },
      'Melbourne': { primary: '#0F1131', secondary: '#CC2031', abbr: 'MEL' },
      'North Melbourne': { primary: '#013B9F', secondary: '#FFFFFF', abbr: 'NTH' },
      'Port Adelaide': { primary: '#008AAB', secondary: '#000000', abbr: 'PTA' },
      'Richmond': { primary: '#000000', secondary: '#FED102', abbr: 'RIC' },
      'St Kilda': { primary: '#ED1B2F', secondary: '#000000', abbr: 'STK' },
      'Sydney': { primary: '#ED171F', secondary: '#FFFFFF', abbr: 'SYD' },
      'West Coast': { primary: '#002B79', secondary: '#F2A900', abbr: 'WCE' },
      'Western Bulldogs': { primary: '#014896', secondary: '#C6233D', abbr: 'WBD' },
    };

// ------------------- Club logo files (Squiggle) -------------------
    const CLUB_LOGO_FILES = {
      'Adelaide': 'Adelaide', 'Brisbane': 'Brisbane', 'Carlton': 'Carlton',
      'Collingwood': 'Collingwood', 'Essendon': 'Essendon', 'Fremantle': 'Fremantle',
      'Geelong': 'Geelong', 'Gold Coast': 'GoldCoast', 'GWS': 'Giants',
      'Hawthorn': 'Hawthorn', 'Melbourne': 'Melbourne', 'North Melbourne': 'NorthMelbourne',
      'Port Adelaide': 'PortAdelaide', 'Richmond': 'Richmond', 'St Kilda': 'StKilda',
      'Sydney': 'Sydney', 'West Coast': 'WestCoast', 'Western Bulldogs': 'Bulldogs',
    };

// ------------------- Player headshot URLs -------------------
    // Official headshot URLs (from carltonfc.com.au), keyed by 2026 jersey number (photoNumber
    // in app.src.jsx looks them up by player, so a 2027 number never shows the old owner's face).
    // Local files in players/<number>.(png|jpg|webp) always take priority.
    const PLAYER_PHOTOS = {
      2: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1021353.png?im=Scale,width=0.5,height=0.5',
      3: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1017700.png?im=Scale,width=0.5,height=0.5',
      4: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1023495.png?im=Scale,width=0.5,height=0.5',
      5: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1002239.png?im=Scale,width=0.5,height=0.5',
      6: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/294685.png?im=Scale,width=0.5,height=0.5',
      7: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1028515.png?im=Scale,width=0.5,height=0.5',
      8: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1002228.png?im=Scale,width=0.5,height=0.5',
      9: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/990704.png?im=Scale,width=0.5,height=0.5',
      10: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1000953.png?im=Scale,width=0.5,height=0.5',
      11: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/297255.png?im=Scale,width=0.5,height=0.5',
      12: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/998130.png?im=Scale,width=0.5,height=0.5',
      13: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/296294.png?im=Scale,width=0.5,height=0.5',
      14: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/998103.png?im=Scale,width=0.5,height=0.5',
      15: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1027678.png?im=Scale,width=0.5,height=0.5',
      16: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1027282.png?im=Scale,width=0.5,height=0.5',
      17: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1009241.png?im=Scale,width=0.5,height=0.5',
      18: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1006094.png?im=Scale,width=0.5,height=0.5',
      19: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/997100.png?im=Scale,width=0.5,height=0.5',
      20: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1012862.png?im=Scale,width=0.5,height=0.5',
      21: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1022452.png?im=Scale,width=0.5,height=0.5',
      22: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1028526.png?im=Scale,width=0.5,height=0.5',
      23: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/993832.png?im=Scale,width=0.5,height=0.5',
      24: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/297907.png?im=Scale,width=0.5,height=0.5',
      25: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1023346.png?im=Scale,width=0.5,height=0.5',
      26: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/295265.png?im=Scale,width=0.5,height=0.5',
      27: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/298290.png?im=Scale,width=0.5,height=0.5',
      28: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1028496.png?im=Scale,width=0.5,height=0.5',
      29: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/294036.png?im=Scale,width=0.5,height=0.5',
      30: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1033066.png?im=Scale,width=0.5,height=0.5',
      31: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1017057.png?im=Scale,width=0.5,height=0.5',
      32: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1027964.png?im=Scale,width=0.5,height=0.5',
      33: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/997316.png?im=Scale,width=0.5,height=0.5',
      34: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1035129.png?im=Scale,width=0.5,height=0.5',
      35: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1033084.png?im=Scale,width=0.5,height=0.5',
      36: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1032108.png?im=Scale,width=0.5,height=0.5',
      37: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1002795.png?im=Scale,width=0.5,height=0.5',
      38: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1027903.png?im=Scale,width=0.5,height=0.5',
      39: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1036426.png?im=Scale,width=0.5,height=0.5',
      40: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1023489.png?im=Scale,width=0.5,height=0.5',
      41: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1039720.png?im=Scale,width=0.5,height=0.5',
      42: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/295461.png?im=Scale,width=0.5,height=0.5',
      43: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1020097.png?im=Scale,width=0.5,height=0.5',
      44: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1017255.png?im=Scale,width=0.5,height=0.5',
      45: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1020877.png?im=Scale,width=0.5,height=0.5',
      46: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1008154.png?im=Scale,width=0.5,height=0.5',
      47: 'https://s.afl.com.au/staticfile/AFL%20Tenant/AFL/Players/ChampIDImages/AFL/2026014/1016140.png?im=Scale,width=0.5,height=0.5',
    };

// ------------------- B&F history 2016-2025 -------------------
    // B&F History Data (from Google Sheets CFC 2016-2025)
    const BF_HISTORY = {
      2025: [
        { name: 'Adam Cerra', total: 39 }, { name: 'George Hewett', total: 47 }, { name: 'Patrick Cripps', total: 47 },
        { name: 'Zac Williams', total: 30 }, { name: 'Sam Walsh', total: 23 }, { name: 'Harry McKay', total: 20 },
        { name: 'Jack Silvagni', total: 22 }, { name: 'Charlie Curnow', total: 30 }, { name: 'Adam Saad', total: 32 },
        { name: 'Tom De Koning', total: 33 }, { name: 'Nick Haynes', total: 37 }, { name: 'Marc Pittonet', total: 8 },
        { name: 'Francis Evans', total: 12 }, { name: 'Jacob Weitering', total: 34 }, { name: 'Ollie Hollands', total: 27 },
        { name: 'Blake Acres', total: 20 }, { name: 'Lachie Cowan', total: 12 }, { name: 'Mitch McGovern', total: 16 },
        { name: 'Jesse Motlop', total: 20 }, { name: 'Matthew Cottrell', total: 6 }, { name: 'Sam Docherty', total: 13 },
        { name: 'Ashton Moir', total: 7 }, { name: 'Elijah Hollands', total: 4 }, { name: 'Orazio Fantasia', total: 4 },
        { name: 'Cooper Lord', total: 12 }, { name: 'Corey Durdin', total: 9 }, { name: 'Lachie Fogarty', total: 14 },
        { name: 'Matt Carroll', total: 12 }, { name: 'Lewis Young', total: 9 }, { name: 'Flynn Young', total: 4 },
        { name: 'Brodie Kemp', total: 3 }, { name: 'Alex Cincotta', total: 3 }, { name: 'Harry O\'Farrell', total: 3 },
        { name: 'Will White', total: 6 }, { name: 'Jordan Boyd', total: 1 }, { name: 'Hudson O\'Keefe', total: 1 },
      ],
      2024: [
        { name: 'Patrick Cripps', total: 67 }, { name: 'Jacob Weitering', total: 49 }, { name: 'Charlie Curnow', total: 46 },
        { name: 'Harry McKay', total: 46 }, { name: 'Nic Newman', total: 45 }, { name: 'Blake Acres', total: 44 },
        { name: 'Sam Walsh', total: 42 }, { name: 'George Hewett', total: 38 }, { name: 'Matthew Kennedy', total: 37 },
        { name: 'Tom De Koning', total: 36 }, { name: 'Elijah Hollands', total: 34 }, { name: 'Adam Saad', total: 31 },
        { name: 'Brodie Kemp', total: 28 }, { name: 'Mitch McGovern', total: 26 }, { name: 'Lachie Fogarty', total: 22 },
        { name: 'Jordan Boyd', total: 22 }, { name: 'Zac Williams', total: 22 }, { name: 'Matt Owies', total: 22 },
        { name: 'Adam Cerra', total: 19 }, { name: 'Marc Pittonet', total: 19 }, { name: 'Lachie Cowan', total: 19 },
        { name: 'Alex Cincotta', total: 17 }, { name: 'Ollie Hollands', total: 14 }, { name: 'Matthew Cottrell', total: 9 },
        { name: 'Orazio Fantasia', total: 8 }, { name: 'Jack Carroll', total: 7 }, { name: 'Lewis Young', total: 6 },
        { name: 'Jesse Motlop', total: 5 }, { name: 'Corey Durdin', total: 5 }, { name: 'Cooper Lord', total: 4 },
        { name: 'David Cuningham', total: 3 }, { name: 'Ashton Moir', total: 2 }, { name: 'Jack Martin', total: 2 },
        { name: 'Jaxon Binns', total: 2 }, { name: 'Sam Docherty', total: 1 }, { name: 'Caleb Marchbank', total: 1 },
      ],
      2023: [
        { name: 'Charlie Curnow', total: 64 }, { name: 'Jacob Weitering', total: 62 }, { name: 'Adam Cerra', total: 54 },
        { name: 'Adam Saad', total: 52 }, { name: 'Patrick Cripps', total: 51 }, { name: 'Blake Acres', total: 51 },
        { name: 'Nic Newman', total: 48 }, { name: 'Sam Docherty', total: 47 }, { name: 'Sam Walsh', total: 46 },
        { name: 'Harry McKay', total: 32 }, { name: 'George Hewett', total: 31 }, { name: 'Mitch McGovern', total: 31 },
        { name: 'Tom De Koning', total: 26 }, { name: 'Jack Martin', total: 25 }, { name: 'Lewis Young', total: 23 },
        { name: 'Marc Pittonet', total: 23 }, { name: 'Jesse Motlop', total: 22 }, { name: 'Matthew Kennedy', total: 22 },
        { name: 'Brodie Kemp', total: 20 }, { name: 'Jack Silvagni', total: 19 }, { name: 'Matthew Owies', total: 19 },
        { name: 'Matthew Cottrell', total: 16 }, { name: 'Alex Cincotta', total: 16 }, { name: 'Oliver Hollands', total: 16 },
        { name: 'Zac Fisher', total: 14 }, { name: 'Jordan Boyd', total: 14 }, { name: 'Lachie Fogarty', total: 13 },
        { name: 'David Cuningham', total: 10 }, { name: 'Corey Durdin', total: 10 }, { name: 'Ed Curnow', total: 9 },
        { name: 'Caleb Marchbank', total: 9 }, { name: 'Paddy Dow', total: 8 },
      ],
      2021: [
        { name: 'Sam Walsh', total: 63 }, { name: 'Jacob Weitering', total: 54 }, { name: 'Adam Saad', total: 45 },
        { name: 'Harry McKay', total: 40 }, { name: 'Patrick Cripps', total: 39 }, { name: 'Ed Curnow', total: 37 },
        { name: 'Liam Jones', total: 36 }, { name: 'Zac Williams', total: 27 }, { name: 'Eddie Betts', total: 26 },
        { name: 'Lachie Plowman', total: 26 }, { name: 'Sam Docherty', total: 24 }, { name: 'Matthew Kennedy', total: 24 },
        { name: 'Jack Silvagni', total: 21 }, { name: 'Nic Newman', total: 19 }, { name: 'Marc Pittonet', total: 18 },
        { name: 'Paddy Dow', total: 18 }, { name: 'Sam Petrevski-Seton', total: 17 }, { name: 'Jack Martin', total: 15 },
        { name: 'Matt Owies', total: 12 }, { name: 'Marc Murphy', total: 12 }, { name: 'Lachie Fogarty', total: 12 },
        { name: 'Liam Stocker', total: 12 }, { name: 'Matthew Cottrell', total: 9 }, { name: 'Zac Fisher', total: 9 },
        { name: 'Tom De Koning', total: 9 }, { name: 'Jack Newnes', total: 8 }, { name: 'Michael Gibbons', total: 6 },
        { name: 'David Cuningham', total: 6 }, { name: 'Mitch McGovern', total: 3 },
      ],
      2020: [
        { name: 'Jacob Weitering', total: 47 }, { name: 'Patrick Cripps', total: 38 }, { name: 'Sam Walsh', total: 36 },
        { name: 'Liam Jones', total: 33 }, { name: 'Ed Curnow', total: 33 }, { name: 'Will Setterfield', total: 32 },
        { name: 'Jack Martin', total: 30 }, { name: 'Lachie Plowman', total: 29 }, { name: 'Sam Docherty', total: 28 },
        { name: 'Marc Murphy', total: 28 }, { name: 'Kade Simpson', total: 27 }, { name: 'Harry McKay', total: 27 },
        { name: 'Sam Petrevski-Seton', total: 26 }, { name: 'Levi Casboult', total: 23 }, { name: 'Michael Gibbons', total: 20 },
        { name: 'Jack Newnes', total: 20 }, { name: 'Eddie Betts', total: 19 }, { name: 'Marc Pittonet', total: 19 },
        { name: 'David Cuningham', total: 18 }, { name: 'Tom Williamson', total: 18 }, { name: 'Zac Fisher', total: 14 },
        { name: 'Mitch McGovern', total: 13 }, { name: 'Tom De Koning', total: 11 }, { name: 'Matthew Kennedy', total: 10 },
      ],
      2019: [
        { name: 'Patrick Cripps', total: 60 }, { name: 'Sam Walsh', total: 50 }, { name: 'Jacob Weitering', total: 47 },
        { name: 'Ed Curnow', total: 45 }, { name: 'Marc Murphy', total: 43 }, { name: 'Sam Petrevski-Seton', total: 43 },
        { name: 'Jack Silvagni', total: 35 }, { name: 'Kade Simpson', total: 33 }, { name: 'Liam Jones', total: 32 },
        { name: 'Levi Casboult', total: 31 }, { name: 'Dale Thomas', total: 30 }, { name: 'Harry McKay', total: 30 },
        { name: 'Nic Newman', total: 29 }, { name: 'Lachie Plowman', total: 27 }, { name: 'Michael Gibbons', total: 26 },
        { name: 'Matthew Kreuzer', total: 25 }, { name: 'Zac Fisher', total: 24 }, { name: 'Will Setterfield', total: 23 },
        { name: 'Mitch McGovern', total: 20 }, { name: 'Charlie Curnow', total: 19 }, { name: 'Caleb Marchbank', total: 18 },
        { name: 'Paddy Dow', total: 17 }, { name: 'David Cuningham', total: 13 }, { name: 'Lochie O\'Brien', total: 12 },
        { name: 'Matthew Kennedy', total: 10 }, { name: 'Darcy Lang', total: 5 },
      ],
      2018: [
        { name: 'Patrick Cripps', total: 69 }, { name: 'Kade Simpson', total: 50 }, { name: 'Charlie Curnow', total: 39 },
        { name: 'Zac Fisher', total: 33 }, { name: 'Ed Curnow', total: 39 }, { name: 'Dale Thomas', total: 34 },
        { name: 'Marc Murphy', total: 22 }, { name: 'Liam Jones', total: 25 }, { name: 'Harry McKay', total: 19 },
        { name: 'Jacob Weitering', total: 17 }, { name: 'Matthew Kreuzer', total: 14 }, { name: 'Paddy Dow', total: 21 },
        { name: 'Sam Petrevski-Seton', total: 21 }, { name: 'Caleb Marchbank', total: 11 }, { name: 'Jed Lamb', total: 16 },
        { name: 'Matthew Wright', total: 18 }, { name: 'Jack Silvagni', total: 12 }, { name: 'Levi Casboult', total: 8 },
        { name: 'Lochie O\'Brien', total: 14 }, { name: 'Matthew Kennedy', total: 9 }, { name: 'Lachie Plowman', total: 6 },
        { name: 'Sam Rowe', total: 9 }, { name: 'David Cuningham', total: 2 },
      ],
      2017: [
        { name: 'Marc Murphy', total: 49 }, { name: 'Bryce Gibbs', total: 47 }, { name: 'Matthew Kreuzer', total: 47 },
        { name: 'Sam Docherty', total: 46 }, { name: 'Patrick Cripps', total: 28 }, { name: 'Charlie Curnow', total: 27 },
        { name: 'Kade Simpson', total: 27 }, { name: 'Lachie Plowman', total: 25 }, { name: 'Liam Jones', total: 24 },
        { name: 'Matthew Wright', total: 22 }, { name: 'Jacob Weitering', total: 20 }, { name: 'Levi Casboult', total: 19 },
        { name: 'Ed Curnow', total: 17 }, { name: 'Sam Petrevski-Seton', total: 17 }, { name: 'Jack Silvagni', total: 12 },
        { name: 'Sam Kerridge', total: 12 }, { name: 'Jed Lamb', total: 12 }, { name: 'Sam Rowe', total: 11 },
        { name: 'Dale Thomas', total: 11 }, { name: 'Blaine Boekhorst', total: 10 }, { name: 'Caleb Marchbank', total: 8 },
        { name: 'Jarrod Pickett', total: 8 }, { name: 'Zac Fisher', total: 7 }, { name: 'David Cuningham', total: 5 },
        { name: 'Harry McKay', total: 2 },
      ],
      2016: [
        { name: 'Patrick Cripps', total: 79 }, { name: 'Sam Docherty', total: 94 }, { name: 'Bryce Gibbs', total: 85 },
        { name: 'Kade Simpson', total: 85 }, { name: 'Ed Curnow', total: 80 }, { name: 'Marc Murphy', total: 50 },
        { name: 'Dale Thomas', total: 75 }, { name: 'Sam Kerridge', total: 72 }, { name: 'Zach Tuohy', total: 73 },
        { name: 'Sam Rowe', total: 71 }, { name: 'Jed Lamb', total: 57 }, { name: 'Lachie Plowman', total: 50 },
        { name: 'Jacob Weitering', total: 59 }, { name: 'Matthew Kreuzer', total: 49 }, { name: 'Ciaran Byrne', total: 55 },
        { name: 'Andrejs Everitt', total: 45 }, { name: 'Dennis Armfield', total: 41 }, { name: 'Andrew Phillips', total: 30 },
        { name: 'Andrew Walker', total: 37 }, { name: 'Levi Casboult', total: 51 }, { name: 'Nick Graham', total: 25 },
        { name: 'Charlie Curnow', total: 21 }, { name: 'Liam Jones', total: 24 },
      ],
    };

// ------------------- Per-round match stats -------------------
    // Team Stats Data (from match CSVs — Carlton players only)
    const MATCH_STATS = {
      OR: { opponent: 'Sydney', venue: 'SCG', players: [
        { name:'Marc Pittonet', rating:26.0, tog:67, k:7,hb:6,d:13,de:76.9,mg:238,i50:4,cp:6,gb:2,m:3,im:0,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:6,tk:2,pa:12,ho:34 ,epc:5.8,epoc:15.8,ep:10.6,ebu:4.3},
        { name:'Ben Ainsworth', rating:16.3, tog:74, k:11,hb:3,d:14,de:78.6,mg:333,i50:3,cp:3,gb:2,m:5,im:0,cm:0,sg:3,g:3,b:0,xs:16.5,xsr:1.5,ga:0,si:5,tk:2,pa:6,ho:0 ,epc:0,epoc:14.3,ep:4.5,ebu:9.1},
        { name:'Sam Walsh', rating:15.7, tog:77, k:12,hb:16,d:28,de:82.1,mg:393,i50:3,cp:7,gb:6,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:7,pa:18,ho:0 ,epc:5.2,epoc:6.3,ep:8.3,ebu:3.3},
        { name:'Zac Williams', rating:14.9, tog:79, k:15,hb:6,d:21,de:85.7,mg:505,i50:2,cp:5,gb:4,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:3,tk:1,pa:6,ho:0 ,epc:3.1,epoc:11.4,ep:6.3,ebu:8.5},
        { name:'Adam Saad', rating:12.2, tog:64, k:12,hb:5,d:17,de:82.4,mg:342,i50:1,cp:3,gb:2,m:5,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:5,ho:0 ,epc:0,epoc:11.8,ep:5.9,ebu:6.2},
        { name:'Oliver Florent', rating:12.1, tog:84, k:14,hb:6,d:20,de:85.0,mg:478,i50:3,cp:3,gb:2,m:4,im:0,cm:0,sg:1,g:1,b:0,xs:6.5,xsr:-0.5,ga:0,si:3,tk:3,pa:13,ho:0 ,epc:1.4,epoc:8.2,ep:5.2,ebu:3.8},
        { name:'Cooper Lord', rating:11.3, tog:74, k:14,hb:3,d:17,de:64.7,mg:351,i50:3,cp:5,gb:4,m:5,im:0,cm:0,sg:1,g:0,b:1,xs:3.5,xsr:0.5,ga:0,si:5,tk:4,pa:11,ho:0 ,epc:1.3,epoc:7.4,ep:5.3,ebu:3.3},
        { name:'Harry Dean', rating:11.2, tog:80, k:11,hb:6,d:17,de:82.4,mg:394,i50:0,cp:3,gb:2,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:2,pa:6,ho:0 ,epc:0,epoc:10.5,ep:3.8,ebu:5.8},
        { name:'Mitch McGovern', rating:10.0, tog:79, k:11,hb:5,d:16,de:75.0,mg:319,i50:3,cp:6,gb:3,m:3,im:0,cm:1,sg:2,g:1,b:1,xs:8.5,xsr:-2.5,ga:2,si:7,tk:2,pa:8,ho:0 ,epc:1.3,epoc:5.7,ep:5.1,ebu:2},
        { name:'Patrick Cripps', rating:8.9, tog:80, k:8,hb:21,d:29,de:72.4,mg:232,i50:2,cp:14,gb:6,m:2,im:0,cm:0,sg:2,g:1,b:1,xs:5.4,xsr:0.6,ga:0,si:9,tk:7,pa:20,ho:0 ,epc:5.1,epoc:0.9,ep:5.9,ebu:-2.9},
        { name:'Oliver Hollands', rating:7.5, tog:82, k:14,hb:5,d:19,de:89.5,mg:367,i50:2,cp:4,gb:4,m:7,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:2,pa:7,ho:0 ,epc:0,epoc:5.4,ep:3.6,ebu:1.9},
        { name:'Ashton Moir', rating:6.8, tog:78, k:9,hb:5,d:14,de:71.4,mg:257,i50:2,cp:5,gb:3,m:3,im:0,cm:0,sg:1,g:1,b:0,xs:4.1,xsr:1.9,ga:0,si:4,tk:5,pa:18,ho:0 ,epc:0.4,epoc:3.1,ep:3.2,ebu:-0.3},
        { name:'Jagga Smith', rating:6.0, tog:79, k:8,hb:10,d:18,de:72.2,mg:190,i50:2,cp:10,gb:6,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:7,pa:16,ho:0 ,epc:2.7,epoc:0.3,ep:3.4,ebu:-2.1},
        { name:'Will Hayward', rating:6.0, tog:75, k:11,hb:3,d:14,de:64.3,mg:322,i50:1,cp:3,gb:2,m:4,im:0,cm:0,sg:2,g:1,b:1,xs:8.6,xsr:-2.6,ga:1,si:6,tk:4,pa:11,ho:0 ,epc:0,epoc:4.4,ep:3.4,ebu:0.7},
        { name:'Elijah Hollands', rating:5.9, tog:79, k:6,hb:12,d:18,de:83.3,mg:168,i50:1,cp:5,gb:3,m:2,im:0,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:3,pa:10,ho:0 ,epc:0.9,epoc:2.3,ep:3.2,ebu:-0.5},
        { name:'Jacob Weitering', rating:5.8, tog:95, k:10,hb:2,d:12,de:83.3,mg:136,i50:0,cp:6,gb:2,m:9,im:4,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:1,pa:3,ho:0 ,epc:0,epoc:5.2,ep:3.7,ebu:1.3},
        { name:'Brodie Kemp', rating:5.4, tog:92, k:10,hb:7,d:17,de:70.6,mg:255,i50:1,cp:5,gb:5,m:7,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:0,pa:6,ho:0 ,epc:0,epoc:4,ep:2.7,ebu:0.8},
        { name:'Lachie Fogarty', rating:4.9, tog:66, k:5,hb:5,d:10,de:70.0,mg:130,i50:2,cp:3,gb:2,m:3,im:0,cm:1,sg:3,g:2,b:1,xs:15.5,xsr:-3.5,ga:0,si:7,tk:1,pa:3,ho:0 ,epc:1.2,epoc:0.4,ep:3.3,ebu:-2.4},
        { name:'Harry McKay', rating:4.8, tog:96, k:7,hb:3,d:10,de:70.0,mg:156,i50:2,cp:9,gb:4,m:5,im:1,cm:2,sg:4,g:2,b:1,xs:14.3,xsr:-2.3,ga:0,si:5,tk:1,pa:6,ho:0 ,epc:0,epoc:2.2,ep:3.2,ebu:-1.3},
        { name:'Campbell Chesser', rating:3.7, tog:75, k:7,hb:3,d:10,de:60.0,mg:141,i50:2,cp:2,gb:1,m:4,im:0,cm:0,sg:1,g:0,b:0,xs:2.8,xsr:-2.8,ga:1,si:2,tk:2,pa:7,ho:0 ,epc:0,epoc:1.1,ep:1.3,ebu:-0.5},
        { name:'Lewis Young', rating:3.6, tog:100, k:12,hb:3,d:15,de:60.0,mg:245,i50:0,cp:3,gb:2,m:6,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:4,ho:0 ,epc:0,epoc:2.2,ep:2.9,ebu:-1.6},
        { name:'George Hewett', rating:2.8, tog:65, k:2,hb:7,d:9,de:88.9,mg:53,i50:1,cp:6,gb:4,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:5,pa:17,ho:0 ,epc:1.8,epoc:-1.5,ep:3.5,ebu:-4.7},
        { name:'Liam Reidy', rating:1.8, tog:61, k:2,hb:5,d:7,de:71.4,mg:19,i50:0,cp:2,gb:1,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:3,pa:10,ho:0 ,epc:-0.7,epoc:0.2,ep:1.2,ebu:-1.2},
      ]},
      R1: { opponent: 'Richmond', venue: 'MCG', players: [
        { name:'Marc Pittonet', rating:18.7, tog:74, k:6,hb:7,d:13,de:69.2,mg:136,i50:1,cp:11,gb:4,m:0,im:0,cm:0,sg:2,g:1,b:1,xs:7.1,xsr:-0.1,ga:0,si:8,tk:3,pa:9,ho:25 ,epc:10.1,epoc:4.5,ep:7.5,ebu:2.5},
        { name:'George Hewett', rating:18.6, tog:67, k:8,hb:15,d:23,de:87.0,mg:149,i50:2,cp:12,gb:8,m:5,im:1,cm:1,sg:1,g:1,b:0,xs:4.1,xsr:1.9,ga:0,si:6,tk:4,pa:16,ho:0 ,epc:6.2,epoc:8.2,ep:8.6,ebu:5.4},
        { name:'Mitch McGovern', rating:16.0, tog:82, k:11,hb:4,d:15,de:73.3,mg:346,i50:4,cp:9,gb:5,m:6,im:0,cm:2,sg:2,g:2,b:0,xs:6.5,xsr:5.5,ga:1,si:5,tk:1,pa:8,ho:0 ,epc:0,epoc:14.4,ep:9.2,ebu:5.3},
        { name:'Zac Williams', rating:14.6, tog:68, k:12,hb:5,d:17,de:94.1,mg:405,i50:2,cp:5,gb:3,m:3,im:0,cm:1,sg:1,g:1,b:0,xs:3,xsr:3,ga:0,si:2,tk:2,pa:9,ho:0 ,epc:2.3,epoc:11.6,ep:4.7,ebu:9.2},
        { name:'Jacob Weitering', rating:14.4, tog:95, k:7,hb:2,d:9,de:66.7,mg:243,i50:0,cp:6,gb:2,m:5,im:2,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:1,pa:6,ho:2 ,epc:0,epoc:14.1,ep:7.9,ebu:-0.2},
        { name:'Sam Walsh', rating:13.4, tog:83, k:13,hb:17,d:30,de:80.0,mg:480,i50:4,cp:9,gb:5,m:4,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:5,pa:21,ho:0 ,epc:4.8,epoc:3.1,ep:6.3,ebu:2.3},
        { name:'Matthew Carroll', rating:12.0, tog:72, k:10,hb:9,d:19,de:57.9,mg:416,i50:1,cp:8,gb:7,m:3,im:1,cm:1,sg:2,g:0,b:1,xs:4.1,xsr:-3.1,ga:0,si:4,tk:3,pa:11,ho:0 ,epc:0,epoc:10.6,ep:6.6,ebu:2.2},
        { name:'Will Hayward', rating:12.0, tog:74, k:10,hb:6,d:16,de:81.3,mg:322,i50:4,cp:5,gb:5,m:6,im:0,cm:0,sg:1,g:1,b:0,xs:2.5,xsr:3.5,ga:1,si:5,tk:3,pa:14,ho:0 ,epc:0,epoc:9.1,ep:3.8,ebu:5.7},
        { name:'Elijah Hollands', rating:10.9, tog:77, k:7,hb:7,d:14,de:78.6,mg:194,i50:4,cp:8,gb:8,m:3,im:1,cm:0,sg:1,g:0,b:1,xs:2.8,xsr:-1.8,ga:0,si:4,tk:1,pa:8,ho:0 ,epc:1.6,epoc:6.8,ep:10.1,ebu:-0.2},
        { name:'Jagga Smith', rating:10.7, tog:73, k:13,hb:19,d:32,de:68.8,mg:303,i50:5,cp:11,gb:11,m:1,im:0,cm:0,sg:1,g:0,b:1,xs:2.8,xsr:-1.8,ga:0,si:11,tk:5,pa:9,ho:0 ,epc:1.7,epoc:3.7,ep:7.4,ebu:-1.7},
        { name:'Patrick Cripps', rating:8.4, tog:80, k:12,hb:20,d:32,de:59.4,mg:278,i50:4,cp:19,gb:8,m:1,im:0,cm:1,sg:3,g:0,b:3,xs:10.2,xsr:-7.2,ga:1,si:10,tk:3,pa:17,ho:0 ,epc:5.1,epoc:-0.1,ep:10.7,ebu:-5.2},
        { name:'Ben Ainsworth', rating:8.1, tog:78, k:4,hb:4,d:8,de:87.5,mg:140,i50:3,cp:4,gb:4,m:2,im:0,cm:0,sg:1,g:0,b:0,xs:2.5,xsr:-2.5,ga:0,si:2,tk:1,pa:14,ho:0 ,epc:0,epoc:5.7,ep:3.2,ebu:3.1},
        { name:'Cooper Lord', rating:7.6, tog:78, k:14,hb:6,d:20,de:55.0,mg:375,i50:2,cp:6,gb:6,m:5,im:1,cm:0,sg:1,g:1,b:0,xs:3,xsr:3,ga:0,si:5,tk:2,pa:9,ho:0 ,epc:1.1,epoc:4.6,ep:4.9,ebu:1.4},
        { name:'Harry McKay', rating:5.7, tog:91, k:10,hb:2,d:12,de:75.0,mg:243,i50:2,cp:5,gb:2,m:7,im:1,cm:1,sg:4,g:2,b:2,xs:14.9,xsr:-0.9,ga:0,si:6,tk:1,pa:9,ho:0 ,epc:0,epoc:4.1,ep:7.3,ebu:-0.9},
        { name:'Oliver Florent', rating:4.8, tog:80, k:18,hb:6,d:24,de:83.3,mg:606,i50:0,cp:1,gb:1,m:5,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:7,ho:0 ,epc:1,epoc:1.9,ep:1.3,ebu:2.8},
        { name:'Lachie Fogarty', rating:3.5, tog:71, k:1,hb:5,d:6,de:83.3,mg:16,i50:0,cp:4,gb:3,m:0,im:0,cm:0,sg:1,g:0,b:1,xs:5.4,xsr:-4.4,ga:1,si:4,tk:3,pa:11,ho:0 ,epc:1.5,epoc:-0.5,ep:3.5,ebu:-2.8},
        { name:'Campbell Chesser', rating:2.8, tog:77, k:9,hb:6,d:15,de:46.7,mg:328,i50:1,cp:2,gb:2,m:3,im:0,cm:0,sg:2,g:0,b:1,xs:4.6,xsr:-3.6,ga:1,si:5,tk:3,pa:8,ho:0 ,epc:-0.1,epoc:1,ep:1.6,ebu:-0.8},
        { name:'Harry Dean', rating:2.6, tog:76, k:5,hb:2,d:7,de:85.7,mg:207,i50:0,cp:1,gb:0,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:0,pa:4,ho:0 ,epc:0,epoc:4.6,ep:0.6,ebu:1.1},
        { name:'Lewis Young', rating:1.7, tog:96, k:6,hb:4,d:10,de:70.0,mg:165,i50:0,cp:5,gb:3,m:3,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:2,pa:3,ho:2 ,epc:0.3,epoc:0.3,ep:5.3,ebu:-4},
        { name:'Lachlan Cowan', rating:1.3, tog:66, k:8,hb:6,d:14,de:78.6,mg:269,i50:1,cp:2,gb:2,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:2,pa:9,ho:0 ,epc:0,epoc:0.5,ep:2.5,ebu:-1.3},
        { name:'Brodie Kemp', rating:1.2, tog:87, k:6,hb:4,d:10,de:70.0,mg:137,i50:0,cp:0,gb:0,m:6,im:0,cm:0,sg:2,g:1,b:1,xs:4.9,xsr:2.1,ga:0,si:4,tk:4,pa:11,ho:0 ,epc:0,epoc:-1,ep:0.7,ebu:-0.4},
        { name:"Hudson O'Keeffe", rating:0.9, tog:66, k:3,hb:4,d:7,de:57.1,mg:67,i50:2,cp:3,gb:1,m:2,im:0,cm:1,sg:1,g:0,b:1,xs:3.2,xsr:-2.2,ga:0,si:4,tk:3,pa:4,ho:10  ,epc:-1.2,epoc:2.1,ep:3.7,ebu:-4.5},
        { name:'Oliver Hollands', rating:-0.5, tog:86, k:8,hb:6,d:14,de:64.3,mg:298,i50:1,cp:2,gb:2,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:2,tk:1,pa:11,ho:0 ,epc:0,epoc:-1.2,ep:1.1,ebu:-1},
      ]},
      R3: { opponent: 'Melbourne', venue: 'MCG', players: [
        { name:'Elijah Hollands', rating:22.0, tog:69, k:10,hb:15,d:25,de:80.0,mg:284,i50:3,cp:9,gb:9,m:3,im:0,cm:0,sg:2,g:2,b:0,xs:5.6,xsr:6.4,ga:1,si:7,tk:0,pa:9,ho:0 ,epc:1.1,epoc:19.6,ep:6.1,ebu:16},
        { name:'Mitch McGovern', rating:16.6, tog:73, k:7,hb:6,d:13,de:84.6,mg:240,i50:2,cp:9,gb:7,m:2,im:0,cm:0,sg:5,g:3,b:2,xs:16.4,xsr:3.6,ga:0,si:8,tk:2,pa:10,ho:0 ,epc:0,epoc:14.3,ep:8.8,ebu:7.8},
        { name:'Patrick Cripps', rating:15.1, tog:84, k:7,hb:14,d:21,de:57.1,mg:183,i50:3,cp:15,gb:8,m:2,im:0,cm:0,sg:1,g:1,b:0,xs:1.7,xsr:4.3,ga:0,si:7,tk:8,pa:16,ho:0 ,epc:10.2,epoc:-0.6,ep:6.3,ebu:4},
        { name:'Jacob Weitering', rating:13.3, tog:93, k:11,hb:6,d:17,de:76.5,mg:223,i50:0,cp:8,gb:6,m:6,im:3,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:1,pa:7,ho:0 ,epc:0,epoc:13.3,ep:6.8,ebu:3.1},
        { name:'Sam Walsh', rating:12.1, tog:77, k:13,hb:18,d:31,de:67.7,mg:430,i50:3,cp:9,gb:6,m:2,im:0,cm:0,sg:2,g:0,b:2,xs:4.7,xsr:-2.7,ga:0,si:6,tk:6,pa:21,ho:0 ,epc:1.9,epoc:3.4,ep:6.4,ebu:-0.6},
        { name:'Oliver Florent', rating:11.6, tog:87, k:15,hb:2,d:17,de:82.4,mg:501,i50:2,cp:6,gb:4,m:2,im:2,cm:1,sg:1,g:0,b:0,xs:1.5,xsr:-1.5,ga:0,si:3,tk:5,pa:21,ho:0 ,epc:4,epoc:4.2,ep:5.7,ebu:2.5},
        { name:'Zac Williams', rating:11.5, tog:54, k:11,hb:8,d:19,de:73.7,mg:455,i50:4,cp:7,gb:7,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:2,pa:8,ho:0 ,epc:5.3,epoc:5.3,ep:5.1,ebu:5.5},
        { name:'Harry Dean', rating:10.0, tog:81, k:8,hb:2,d:10,de:80.0,mg:171,i50:1,cp:2,gb:2,m:6,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:2,pa:11,ho:0 ,epc:1.6,epoc:5.8,ep:4.4,ebu:0.8},
        { name:'Matthew Carroll', rating:9.4, tog:78, k:9,hb:6,d:15,de:60.0,mg:414,i50:4,cp:4,gb:4,m:3,im:0,cm:0,sg:1,g:1,b:0,xs:5.1,xsr:0.9,ga:0,si:2,tk:1,pa:10,ho:0 ,epc:0,epoc:7.5,ep:2.4,ebu:4.3},
        { name:'Oliver Hollands', rating:9.3, tog:92, k:16,hb:7,d:23,de:87.0,mg:414,i50:2,cp:5,gb:4,m:9,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:3,tk:2,pa:11,ho:0 ,epc:0,epoc:7.2,ep:5.2,ebu:1.5},
        { name:'Ben Ainsworth', rating:9.2, tog:77, k:11,hb:6,d:17,de:76.5,mg:297,i50:1,cp:4,gb:2,m:7,im:0,cm:1,sg:2,g:1,b:1,xs:5.9,xsr:1.1,ga:0,si:5,tk:3,pa:9,ho:0 ,epc:0.4,epoc:6.8,ep:3.8,ebu:3.3},
        { name:'Lewis Young', rating:8.9, tog:96, k:11,hb:5,d:16,de:62.5,mg:256,i50:0,cp:6,gb:5,m:6,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:0,pa:4,ho:3 ,epc:3.1,epoc:3.5,ep:7.4,ebu:-2.8},
        { name:'Harry McKay', rating:8.5, tog:97, k:12,hb:4,d:16,de:50.0,mg:329,i50:3,cp:10,gb:6,m:9,im:0,cm:3,sg:4,g:1,b:1,xs:8.1,xsr:-1.1,ga:0,si:5,tk:3,pa:9,ho:0 ,epc:0,epoc:7.8,ep:10,ebu:-0.3},
        { name:'Lachlan Cowan', rating:8.4, tog:89, k:11,hb:5,d:16,de:81.3,mg:318,i50:2,cp:6,gb:5,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:0,pa:10,ho:0 ,epc:2.8,epoc:5.3,ep:3.8,ebu:3.9},
        { name:'Campbell Chesser', rating:8.0, tog:81, k:6,hb:8,d:14,de:71.4,mg:228,i50:3,cp:3,gb:3,m:4,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:5,pa:17,ho:0 ,epc:0.2,epoc:3.6,ep:3.8,ebu:-1.4},
        { name:'Talor Byrne', rating:6.8, tog:62, k:4,hb:4,d:8,de:50.0,mg:179,i50:1,cp:4,gb:3,m:2,im:0,cm:1,sg:1,g:1,b:0,xs:2.4,xsr:3.6,ga:1,si:4,tk:2,pa:13,ho:0 ,epc:0,epoc:6,ep:3.4,ebu:2.8},
        { name:'Jagga Smith', rating:6.2, tog:75, k:13,hb:12,d:25,de:60.0,mg:238,i50:4,cp:8,gb:7,m:4,im:0,cm:0,sg:1,g:1,b:0,xs:3.9,xsr:2.1,ga:2,si:7,tk:1,pa:10,ho:0 ,epc:3.1,epoc:0.6,ep:4,ebu:-0.3},
        { name:'Marc Pittonet', rating:4.7, tog:70, k:4,hb:4,d:8,de:50.0,mg:108,i50:3,cp:5,gb:1,m:2,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:4,tk:0,pa:6,ho:19 ,epc:2,epoc:1.8,ep:3.8,ebu:0},
        { name:'Will Hayward', rating:4.4, tog:78, k:9,hb:6,d:15,de:53.3,mg:347,i50:5,cp:3,gb:2,m:5,im:0,cm:1,sg:2,g:0,b:1,xs:4.4,xsr:-3.4,ga:0,si:5,tk:2,pa:9,ho:0 ,epc:0,epoc:1.5,ep:3.4,ebu:-1.9},
        { name:'George Hewett', rating:4.2, tog:85, k:9,hb:9,d:18,de:72.2,mg:37,i50:1,cp:11,gb:7,m:5,im:0,cm:0,sg:2,g:0,b:2,xs:6.3,xsr:-4.3,ga:0,si:6,tk:4,pa:23,ho:0 ,epc:2.8,epoc:-1.4,ep:6.6,ebu:-3.6},
        { name:'Francis Evans', rating:2.6, tog:68, k:6,hb:5,d:11,de:81.8,mg:210,i50:2,cp:0,gb:0,m:2,im:0,cm:0,sg:1,g:0,b:1,xs:2.8,xsr:-1.8,ga:2,si:4,tk:3,pa:17,ho:0 ,epc:-0.6,epoc:-0.2,ep:0.8,ebu:-0.2},
        { name:"Hudson O'Keeffe", rating:-0.8, tog:44, k:1,hb:2,d:3,de:33.3,mg:23,i50:1,cp:2,gb:1,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:0,pa:6,ho:4  ,epc:-0.6,epoc:-1.3,ep:1.3,ebu:-1.9},
        { name:'Brodie Kemp', rating:-1.0, tog:89, k:5,hb:2,d:7,de:57.1,mg:87,i50:1,cp:2,gb:2,m:3,im:1,cm:0,sg:1,g:0,b:0,xs:1.2,xsr:-1.2,ga:0,si:0,tk:2,pa:11,ho:0 ,epc:0,epoc:-1.4,ep:2,ebu:-1.7},
      ]},
      R4: { opponent: 'North Melbourne', venue: 'Marvel', players: [
        { name:'Marc Pittonet', rating:20.5, tog:76, k:5,hb:6,d:11,de:45.5,mg:100,i50:0,cp:11,gb:2,m:1,im:0,cm:1,sg:2,g:2,b:0,xs:9,xsr:3,ga:0,si:7,tk:1,pa:3,ho:39 ,epc:14.1,epoc:3.8,ep:10.7,ebu:1.4},
        { name:'Patrick Cripps', rating:15.2, tog:82, k:11,hb:10,d:21,de:71.4,mg:326,i50:3,cp:14,gb:6,m:4,im:0,cm:0,sg:2,g:0,b:0,xs:3.8,xsr:-3.8,ga:0,si:7,tk:4,pa:15,ho:1 ,epc:12.2,epoc:1.1,ep:7.9,ebu:6.3},
        { name:'Sam Walsh', rating:12.3, tog:77, k:10,hb:9,d:19,de:73.7,mg:290,i50:5,cp:9,gb:7,m:3,im:0,cm:0,sg:1,g:1,b:0,xs:2.8,xsr:3.2,ga:0,si:7,tk:5,pa:16,ho:0 ,epc:5.1,epoc:5.9,ep:5.6,ebu:6.7},
        { name:'Matthew Carroll', rating:12.2, tog:75, k:11,hb:4,d:15,de:80.0,mg:398,i50:1,cp:6,gb:5,m:6,im:0,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:0,pa:8,ho:0 ,epc:1,epoc:10.6,ep:4.5,ebu:5.8},
        { name:'Nic Newman', rating:11.5, tog:78, k:17,hb:2,d:19,de:89.5,mg:426,i50:2,cp:1,gb:0,m:9,im:1,cm:1,sg:1,g:1,b:0,xs:3.6,xsr:2.4,ga:0,si:2,tk:1,pa:14,ho:0 ,epc:0,epoc:9.8,ep:1.4,ebu:7.9},
        { name:'Wade Derksen', rating:10.3, tog:83, k:8,hb:3,d:11,de:72.7,mg:194,i50:1,cp:3,gb:3,m:4,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:4,ho:0 ,epc:1.4,epoc:8.5,ep:4.2,ebu:1.1},
        { name:'Jagga Smith', rating:10.2, tog:81, k:7,hb:10,d:17,de:76.5,mg:139,i50:2,cp:10,gb:3,m:3,im:0,cm:1,sg:1,g:1,b:0,xs:5.9,xsr:0.1,ga:0,si:4,tk:1,pa:14,ho:0 ,epc:4.3,epoc:3.1,ep:7.3,ebu:1.2},
        { name:'Elijah Hollands', rating:10.1, tog:84, k:13,hb:5,d:18,de:77.8,mg:301,i50:3,cp:3,gb:2,m:8,im:3,cm:1,sg:1,g:1,b:0,xs:2.3,xsr:3.7,ga:0,si:5,tk:1,pa:6,ho:0 ,epc:-0.6,epoc:9.1,ep:5.3,ebu:6.6},
        { name:'Mitch McGovern', rating:9.8, tog:77, k:6,hb:2,d:8,de:62.5,mg:139,i50:2,cp:5,gb:1,m:2,im:0,cm:0,sg:3,g:2,b:0,xs:11.7,xsr:0.3,ga:1,si:4,tk:6,pa:11,ho:0 ,epc:-1.6,epoc:9,ep:4.8,ebu:2.4},
        { name:'Harry McKay', rating:9.3, tog:95, k:10,hb:2,d:12,de:58.3,mg:281,i50:3,cp:5,gb:3,m:6,im:1,cm:1,sg:4,g:2,b:2,xs:14.2,xsr:-0.2,ga:0,si:4,tk:1,pa:7,ho:0 ,epc:-0.5,epoc:6.2,ep:8.1,ebu:-1.6},
        { name:'Jacob Weitering', rating:7.6, tog:67, k:7,hb:3,d:10,de:90.0,mg:64,i50:0,cp:2,gb:2,m:7,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:0,ho:0 ,epc:0,epoc:7.3,ep:4.7,ebu:0.5},
        { name:'George Hewett', rating:7.2, tog:77, k:10,hb:12,d:22,de:90.9,mg:137,i50:3,cp:10,gb:7,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:3,tk:7,pa:21,ho:0 ,epc:-1.7,epoc:4.1,ep:6.8,ebu:-2.2},
        { name:'Jordan Boyd', rating:7.1, tog:76, k:14,hb:2,d:16,de:93.8,mg:385,i50:1,cp:1,gb:1,m:7,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:5,pa:16,ho:0 ,epc:0,epoc:4.3,ep:1.4,ebu:2.2},
        { name:'Oliver Florent', rating:7.1, tog:86, k:14,hb:6,d:20,de:80.0,mg:263,i50:3,cp:4,gb:2,m:9,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:0,pa:8,ho:0 ,epc:0.7,epoc:5.1,ep:4.2,ebu:2.5},
        { name:'Brodie Kemp', rating:6.6, tog:75, k:8,hb:3,d:11,de:63.6,mg:151,i50:1,cp:2,gb:1,m:4,im:0,cm:0,sg:6,g:3,b:3,xs:24.4,xsr:-3.4,ga:0,si:6,tk:2,pa:8,ho:0 ,epc:3.5,epoc:0.4,ep:3.4,ebu:0.5},
        { name:'Lachlan Cowan', rating:6.4, tog:76, k:9,hb:4,d:13,de:69.2,mg:171,i50:1,cp:4,gb:2,m:4,im:3,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:2,tk:0,pa:10,ho:0 ,epc:-0.6,epoc:5.6,ep:5.3,ebu:0.5},
        { name:'Adam Cerra', rating:5.5, tog:70, k:11,hb:8,d:19,de:52.6,mg:403,i50:5,cp:10,gb:5,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:5,pa:16,ho:0 ,epc:2.7,epoc:0.9,ep:4.1,ebu:-2.1},
        { name:'Lewis Young', rating:4.5, tog:78, k:4,hb:3,d:7,de:85.7,mg:45,i50:2,cp:3,gb:1,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:7,ho:1 ,epc:1.9,epoc:3.1,ep:2.1,ebu:0},
        { name:'Oliver Hollands', rating:4.1, tog:89, k:16,hb:5,d:21,de:85.7,mg:401,i50:1,cp:5,gb:4,m:10,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:5,pa:14,ho:0 ,epc:0.6,epoc:0.5,ep:3.1,ebu:-1.5},
        { name:'Talor Byrne', rating:3.2, tog:62, k:2,hb:3,d:5,de:100,mg:-5,i50:1,cp:1,gb:1,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:4,pa:21,ho:0 ,epc:0,epoc:0.5,ep:0.4,ebu:0.7},
        { name:'Ben Ainsworth', rating:3.1, tog:82, k:11,hb:10,d:21,de:66.7,mg:158,i50:2,cp:2,gb:2,m:8,im:0,cm:0,sg:3,g:0,b:1,xs:5.9,xsr:-4.9,ga:0,si:4,tk:2,pa:15,ho:0 ,epc:-0.7,epoc:-2.8,ep:2.8,ebu:-6.3},
        { name:'Francis Evans', rating:1.4, tog:79, k:11,hb:6,d:17,de:58.8,mg:287,i50:4,cp:3,gb:3,m:2,im:0,cm:0,sg:1,g:0,b:1,xs:1.8,xsr:-0.8,ga:2,si:3,tk:3,pa:12,ho:0 ,epc:1,epoc:-1.3,ep:2.2,ebu:-1.4},
        { name:'Will Hayward', rating:-1.3, tog:75, k:4,hb:2,d:6,de:50.0,mg:84,i50:2,cp:1,gb:1,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:2,pa:14,ho:0 ,epc:0,epoc:-0.1,ep:1.1,ebu:-1.1},
      ]},
      R5: { opponent: 'Adelaide', venue: 'Adelaide Oval', players: [
        { name:'Sam Walsh', rating:19.9, tog:78, k:8,hb:21,d:29,de:79.3,mg:369,i50:5,cp:14,gb:12,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:11,tk:8,pa:28,ho:0 ,epc:0,epoc:11.6,ep:11.6,ebu:1.5},
        { name:'Oliver Florent', rating:17.9, tog:87, k:16,hb:9,d:25,de:68.0,mg:580,i50:5,cp:10,gb:10,m:3,im:1,cm:0,sg:1,g:1,b:0,xs:3.1,xsr:2.9,ga:0,si:3,tk:4,pa:17,ho:0 ,epc:1.6,epoc:16.4,ep:7.0,ebu:11.9},
        { name:'Zac Williams', rating:13.9, tog:72, k:6,hb:9,d:15,de:60.0,mg:220,i50:1,cp:10,gb:8,m:0,im:0,cm:0,sg:2,g:1,b:0,xs:6.7,xsr:-0.7,ga:0,si:6,tk:6,pa:19,ho:0 ,epc:2.2,epoc:8.0,ep:7.1,ebu:3.3},
        { name:'Marc Pittonet', rating:12.1, tog:73, k:8,hb:8,d:16,de:68.8,mg:166,i50:1,cp:11,gb:3,m:0,im:0,cm:0,sg:2,g:0,b:0,xs:7.3,xsr:-7.3,ga:0,si:3,tk:7,pa:12,ho:33 ,epc:7.7,epoc:1.7,ep:7.8,ebu:-2.1},
        { name:'Ben Ainsworth', rating:11.7, tog:76, k:8,hb:5,d:13,de:61.5,mg:187,i50:2,cp:4,gb:4,m:3,im:0,cm:0,sg:3,g:2,b:0,xs:8.4,xsr:3.6,ga:1,si:5,tk:1,pa:14,ho:0 ,epc:0.4,epoc:9.2,ep:3.6,ebu:6.0},
        { name:'Nick Haynes', rating:11.6, tog:85, k:14,hb:4,d:18,de:66.7,mg:478,i50:3,cp:4,gb:4,m:8,im:5,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:4,pa:11,ho:0 ,epc:1.8,epoc:7.0,ep:7.2,ebu:0.9},
        { name:'Lewis Young', rating:11.4, tog:97, k:4,hb:6,d:10,de:70.0,mg:84,i50:1,cp:4,gb:3,m:1,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:3,ho:0 ,epc:0,epoc:9.7,ep:4.3,ebu:-1.1},
        { name:'Francis Evans', rating:10.2, tog:74, k:8,hb:7,d:15,de:46.7,mg:262,i50:5,cp:8,gb:7,m:1,im:0,cm:0,sg:2,g:1,b:1,xs:5.6,xsr:1.4,ga:0,si:3,tk:6,pa:13,ho:0 ,epc:1.3,epoc:6.9,ep:7.5,ebu:1.3},
        { name:'Mitch McGovern', rating:9.9, tog:78, k:8,hb:2,d:10,de:60.0,mg:185,i50:2,cp:4,gb:1,m:3,im:0,cm:1,sg:3,g:2,b:1,xs:12.7,xsr:0.3,ga:0,si:3,tk:4,pa:16,ho:0 ,epc:0,epoc:9.0,ep:5.0,ebu:2.5},
        { name:'Adam Cerra', rating:9.8, tog:77, k:7,hb:16,d:23,de:65.2,mg:186,i50:4,cp:14,gb:10,m:0,im:0,cm:0,sg:1,g:1,b:0,xs:2.6,xsr:3.4,ga:0,si:5,tk:7,pa:27,ho:0 ,epc:6.2,epoc:-0.1,ep:7.4,ebu:-1.0},
        { name:'Brodie Kemp', rating:9.3, tog:74, k:4,hb:5,d:9,de:88.9,mg:195,i50:3,cp:2,gb:2,m:2,im:0,cm:0,sg:1,g:0,b:0,xs:1.5,xsr:-1.5,ga:2,si:3,tk:4,pa:10,ho:0 ,epc:0,epoc:8.1,ep:2.0,ebu:5.6},
        { name:'Matthew Carroll', rating:9.2, tog:79, k:8,hb:5,d:13,de:76.9,mg:327,i50:3,cp:7,gb:5,m:2,im:1,cm:1,sg:1,g:1,b:0,xs:5.1,xsr:0.9,ga:2,si:4,tk:1,pa:12,ho:0 ,epc:0,epoc:9.7,ep:7.3,ebu:3.4},
        { name:'Elijah Hollands', rating:8.6, tog:80, k:10,hb:6,d:16,de:68.8,mg:276,i50:3,cp:7,gb:3,m:2,im:0,cm:1,sg:2,g:1,b:0,xs:7.4,xsr:-1.4,ga:0,si:2,tk:5,pa:16,ho:0 ,epc:0.2,epoc:6.9,ep:6.3,ebu:-1.2},
        { name:'Jordan Boyd', rating:8.5, tog:70, k:12,hb:1,d:13,de:76.9,mg:276,i50:2,cp:3,gb:1,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:1,pa:5,ho:0 ,epc:0,epoc:5.9,ep:3.6,ebu:1.6},
        { name:'Nic Newman', rating:7.9, tog:79, k:16,hb:3,d:19,de:94.7,mg:546,i50:1,cp:4,gb:2,m:1,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:3,pa:13,ho:0 ,epc:2.7,epoc:2.5,ep:4.2,ebu:1.0},
        { name:'Patrick Cripps', rating:7.8, tog:80, k:13,hb:16,d:29,de:62.1,mg:361,i50:4,cp:16,gb:11,m:2,im:0,cm:1,sg:2,g:0,b:2,xs:6.2,xsr:-4.2,ga:1,si:10,tk:9,pa:30,ho:0 ,epc:4.7,epoc:-2.1,ep:8.6,ebu:-1.7},
        { name:'Jagga Smith', rating:7.5, tog:72, k:10,hb:9,d:19,de:57.9,mg:226,i50:4,cp:10,gb:8,m:0,im:0,cm:0,sg:1,g:0,b:0,xs:3.1,xsr:-3.1,ga:0,si:4,tk:3,pa:19,ho:0 ,epc:3.0,epoc:1.5,ep:5.0,ebu:0.2},
        { name:'Hudson O\'Keeffe', rating:7.4, tog:32, k:4,hb:3,d:7,de:42.9,mg:164,i50:2,cp:6,gb:4,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:1,pa:4,ho:10 ,epc:3.1,epoc:3.6,ep:4.6,ebu:1.8},
        { name:'Talor Byrne', rating:6.7, tog:73, k:5,hb:4,d:9,de:66.7,mg:136,i50:3,cp:5,gb:4,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:29,ho:0 ,epc:0,epoc:3.0,ep:4.1,ebu:-1.1},
        { name:'Lachlan Cowan', rating:4.1, tog:92, k:14,hb:4,d:18,de:55.6,mg:424,i50:3,cp:4,gb:4,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:2,pa:14,ho:0 ,epc:-1.8,epoc:4.9,ep:4.0,ebu:-0.1},
        { name:'Wade Derksen', rating:2.3, tog:90, k:7,hb:3,d:10,de:70.0,mg:214,i50:0,cp:2,gb:2,m:4,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:10,ho:0 ,epc:0.4,epoc:2.4,ep:3.0,ebu:0.6},
        { name:'Harry McKay', rating:2.0, tog:95, k:5,hb:2,d:7,de:71.4,mg:142,i50:1,cp:7,gb:4,m:3,im:0,cm:2,sg:1,g:1,b:0,xs:5.7,xsr:0.3,ga:0,si:1,tk:4,pa:9,ho:0 ,epc:0,epoc:1.3,ep:6.3,ebu:-0.1},
        { name:'Oliver Hollands', rating:0.0, tog:87, k:10,hb:5,d:15,de:73.3,mg:375,i50:2,cp:6,gb:3,m:4,im:2,cm:0,sg:2,g:1,b:1,xs:8.7,xsr:-1.7,ga:1,si:3,tk:5,pa:18,ho:0 ,epc:0.1,epoc:3.0,ep:5.3,ebu:-0.2},
      ]},
      R6: { opponent: 'Collingwood', venue: 'MCG', players: [
        { name:'Oliver Florent', rating:17.9, tog:87, k:17,hb:6,d:23,de:82.6,mg:575,i50:2,cp:6,gb:6,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:4,pa:13,ho:0 ,epc:2.0,epoc:13.0,ep:3.2,ebu:10.8},
        { name:'Zac Williams', rating:17.3, tog:73, k:17,hb:9,d:26,de:84.6,mg:361,i50:3,cp:9,gb:9,m:6,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:4,pa:16,ho:0 ,epc:3.3,epoc:11.2,ep:9.5,ebu:6.1},
        { name:'Will Hayward', rating:15.5, tog:75, k:9,hb:7,d:16,de:75.0,mg:294,i50:4,cp:7,gb:4,m:5,im:0,cm:2,sg:2,g:1,b:0,xs:4.0,xsr:2.0,ga:1,si:7,tk:2,pa:11,ho:0 ,epc:0,epoc:12.2,ep:7.6,ebu:7.2},
        { name:'Marc Pittonet', rating:14.8, tog:75, k:11,hb:10,d:21,de:42.9,mg:133,i50:0,cp:12,gb:7,m:2,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:4,pa:8,ho:20 ,epc:8.0,epoc:3.0,ep:8.2,ebu:0.4},
        { name:'Matthew Carroll', rating:13.9, tog:87, k:13,hb:4,d:17,de:70.6,mg:385,i50:5,cp:7,gb:5,m:6,im:0,cm:1,sg:4,g:2,b:1,xs:16.4,xsr:-3.4,ga:0,si:7,tk:1,pa:14,ho:0 ,epc:0,epoc:10.1,ep:6.1,ebu:2.9},
        { name:'Sam Walsh', rating:12.8, tog:84, k:11,hb:17,d:28,de:78.6,mg:386,i50:5,cp:9,gb:8,m:7,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:7,tk:7,pa:28,ho:0 ,epc:2.9,epoc:3.9,ep:6.2,ebu:2.7},
        { name:'Patrick Cripps', rating:12.5, tog:81, k:7,hb:18,d:25,de:72.0,mg:174,i50:3,cp:11,gb:6,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:6,pa:22,ho:0 ,epc:6.5,epoc:2.3,ep:5.7,ebu:3.5},
        { name:'Jacob Weitering', rating:12.5, tog:96, k:13,hb:7,d:20,de:80.0,mg:319,i50:0,cp:7,gb:6,m:9,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:2,pa:6,ho:0 ,epc:0,epoc:11.8,ep:5.1,ebu:2.4},
        { name:'Harry Dean', rating:10.2, tog:79, k:7,hb:6,d:13,de:84.6,mg:115,i50:0,cp:5,gb:3,m:5,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:0,pa:7,ho:0 ,epc:0.7,epoc:8.3,ep:4.5,ebu:2.5},
        { name:'Lachlan Cowan', rating:9.3, tog:72, k:12,hb:8,d:20,de:75.0,mg:410,i50:3,cp:3,gb:3,m:8,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:2,pa:8,ho:0 ,epc:0.4,epoc:9.1,ep:3.9,ebu:4.5},
        { name:'Ben Ainsworth', rating:9.0, tog:85, k:10,hb:9,d:19,de:73.7,mg:256,i50:3,cp:2,gb:1,m:4,im:0,cm:0,sg:3,g:2,b:1,xs:9.6,xsr:3.4,ga:1,si:7,tk:1,pa:9,ho:0 ,epc:0,epoc:6.9,ep:1.8,ebu:5.8},
        { name:'Jagga Smith', rating:8.7, tog:64, k:9,hb:11,d:20,de:70.0,mg:97,i50:2,cp:7,gb:5,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:3,pa:16,ho:0 ,epc:2.4,epoc:2.7,ep:5.4,ebu:-0.6},
        { name:'Mitch McGovern', rating:8.2, tog:75, k:5,hb:2,d:7,de:100.0,mg:101,i50:0,cp:1,gb:0,m:1,im:0,cm:0,sg:3,g:3,b:0,xs:14.6,xsr:3.4,ga:1,si:5,tk:4,pa:10,ho:0 ,epc:0,epoc:5.7,ep:1.6,ebu:3.9},
        { name:'Nic Newman', rating:8.1, tog:79, k:18,hb:6,d:24,de:79.2,mg:468,i50:2,cp:4,gb:2,m:6,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:4,pa:11,ho:0 ,epc:0,epoc:5.2,ep:4.2,ebu:1.1},
        { name:'Francis Evans', rating:7.9, tog:74, k:8,hb:2,d:10,de:60.0,mg:292,i50:3,cp:3,gb:2,m:2,im:0,cm:0,sg:2,g:1,b:0,xs:7.2,xsr:-1.2,ga:3,si:5,tk:5,pa:15,ho:0 ,epc:0,epoc:7.0,ep:3.0,ebu:5.1},
        { name:'Adam Cerra', rating:7.8, tog:72, k:11,hb:11,d:22,de:54.5,mg:210,i50:1,cp:9,gb:8,m:4,im:0,cm:0,sg:1,g:0,b:1,xs:3.3,xsr:-2.3,ga:0,si:7,tk:4,pa:18,ho:0 ,epc:-0.6,epoc:4.4,ep:7.2,ebu:-3.3},
        { name:'Brodie Kemp', rating:7.2, tog:92, k:10,hb:6,d:16,de:68.8,mg:146,i50:2,cp:7,gb:6,m:8,im:1,cm:1,sg:3,g:2,b:1,xs:11.6,xsr:1.4,ga:0,si:7,tk:0,pa:3,ho:0 ,epc:0,epoc:4.7,ep:9.7,ebu:-1.4},
        { name:'Oliver Hollands', rating:5.6, tog:92, k:7,hb:9,d:16,de:68.8,mg:217,i50:1,cp:5,gb:4,m:6,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:2,pa:10,ho:0 ,epc:-0.4,epoc:2.4,ep:2.5,ebu:0.3},
        { name:'Lewis Young', rating:4.9, tog:64, k:5,hb:3,d:8,de:62.5,mg:154,i50:3,cp:2,gb:0,m:2,im:1,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:3,pa:9,ho:7 ,epc:2.0,epoc:1.1,ep:3.3,ebu:-0.7},
        { name:'Nick Haynes', rating:3.4, tog:91, k:11,hb:7,d:18,de:61.1,mg:255,i50:0,cp:6,gb:5,m:5,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:8,ho:0 ,epc:0.6,epoc:4.2,ep:5.0,ebu:-1.9},
        { name:'Talor Byrne', rating:2.2, tog:69, k:5,hb:3,d:8,de:62.5,mg:152,i50:1,cp:4,gb:1,m:4,im:0,cm:1,sg:2,g:0,b:2,xs:7.6,xsr:-5.6,ga:0,si:4,tk:3,pa:14,ho:0 ,epc:-1.2,epoc:1.3,ep:4.7,ebu:-3.5},
        { name:'Harry McKay', rating:-0.1, tog:75, k:9,hb:3,d:12,de:58.3,mg:185,i50:1,cp:6,gb:2,m:5,im:0,cm:1,sg:5,g:1,b:4,xs:15.3,xsr:-5.3,ga:1,si:8,tk:0,pa:2,ho:0 ,epc:0,epoc:0.6,ep:6.8,ebu:-4.4},
        { name:'Elijah Hollands', rating:-0.2, tog:60, k:1,hb:0,d:1,de:0.0,mg:1,i50:0,cp:0,gb:0,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:3,ho:0 ,epc:0,epoc:-0.3,ep:0,ebu:-0.3},
      ]},
      R7: { opponent: 'Fremantle', venue: 'Optus Stadium', players: [
        { name:'Sam Walsh', rating:19.0, tog:81, k:19,hb:13,d:32,de:65.6,mg:599,i50:8,cp:12,gb:7,m:5,im:0,cm:0,sg:2,g:1,b:1,xs:5.7,xsr:1.3,ga:1,si:6,tk:7,pa:20,ho:0 ,epc:3.1,epoc:10.0,ep:7.4,ebu:5.1},
        { name:'Liam Reidy', rating:16.3, tog:79, k:4,hb:11,d:15,de:80.0,mg:146,i50:2,cp:7,gb:7,m:2,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:4,pa:18,ho:12 ,epc:7.7,epoc:4.0,ep:5.4,ebu:0.6},
        { name:'Patrick Cripps', rating:16.2, tog:77, k:8,hb:23,d:31,de:64.5,mg:283,i50:5,cp:24,gb:15,m:1,im:0,cm:0,sg:3,g:1,b:1,xs:12.6,xsr:-5.6,ga:0,si:8,tk:7,pa:18,ho:0 ,epc:8.5,epoc:2.4,ep:12.2,ebu:0.7},
        { name:'Jacob Weitering', rating:14.5, tog:94, k:9,hb:5,d:14,de:100.0,mg:83,i50:0,cp:7,gb:4,m:5,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:1,pa:4,ho:0 ,epc:0,epoc:14.0,ep:6.9,ebu:4.0},
        { name:'Oliver Florent', rating:13.0, tog:80, k:11,hb:9,d:20,de:70.0,mg:395,i50:4,cp:7,gb:7,m:5,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:15,ho:0 ,epc:1.2,epoc:7.4,ep:6.5,ebu:2.1},
        { name:'Nick Haynes', rating:11.5, tog:92, k:14,hb:5,d:19,de:89.5,mg:425,i50:1,cp:5,gb:4,m:7,im:3,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:0,pa:10,ho:0 ,epc:0,epoc:11.7,ep:6.9,ebu:6.0},
        { name:'Mitch McGovern', rating:10.8, tog:77, k:7,hb:1,d:8,de:62.5,mg:148,i50:2,cp:3,gb:2,m:2,im:0,cm:0,sg:4,g:3,b:0,xs:16.3,xsr:1.7,ga:0,si:5,tk:1,pa:11,ho:0 ,epc:0.2,epoc:9.3,ep:4.3,ebu:5.9},
        { name:'Nic Newman', rating:10.1, tog:83, k:15,hb:7,d:22,de:86.4,mg:337,i50:1,cp:3,gb:3,m:7,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:2,pa:16,ho:0 ,epc:0.8,epoc:4.9,ep:2.7,ebu:3.0},
        { name:'Zac Williams', rating:9.9, tog:76, k:12,hb:5,d:17,de:76.5,mg:441,i50:2,cp:6,gb:5,m:2,im:1,cm:0,sg:1,g:0,b:1,xs:3.5,xsr:-2.5,ga:0,si:6,tk:5,pa:15,ho:0 ,epc:3.2,epoc:5.7,ep:5.4,ebu:3.2},
        { name:'Jagga Smith', rating:8.8, tog:76, k:8,hb:11,d:19,de:100.0,mg:285,i50:4,cp:3,gb:2,m:8,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:5,pa:16,ho:0 ,epc:0.1,epoc:6.6,ep:2.3,ebu:4.2},
        { name:'Lewis Young', rating:8.7, tog:79, k:4,hb:6,d:10,de:70.0,mg:104,i50:1,cp:7,gb:4,m:4,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:0,pa:3,ho:0 ,epc:0,epoc:9.1,ep:7.0,ebu:-1.4},
        { name:'Cooper Lord', rating:7.8, tog:65, k:8,hb:10,d:18,de:50.0,mg:206,i50:2,cp:8,gb:5,m:0,im:0,cm:0,sg:1,g:0,b:1,xs:2.7,xsr:-1.7,ga:1,si:7,tk:6,pa:13,ho:0 ,epc:0.7,epoc:2.7,ep:4.8,ebu:0},
        { name:'Adam Cerra', rating:7.5, tog:77, k:10,hb:11,d:21,de:90.5,mg:322,i50:2,cp:7,gb:5,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:8,tk:4,pa:22,ho:0 ,epc:0.2,epoc:6.7,ep:5.3,ebu:2.7},
        { name:'Brodie Kemp', rating:7.2, tog:91, k:8,hb:0,d:8,de:75.0,mg:188,i50:2,cp:2,gb:0,m:7,im:2,cm:0,sg:6,g:4,b:1,xs:24.5,xsr:0.5,ga:0,si:5,tk:1,pa:10,ho:0 ,epc:0,epoc:5.3,ep:6.6,ebu:-0.6},
        { name:'Matthew Cottrell', rating:6.9, tog:73, k:5,hb:5,d:10,de:80.0,mg:158,i50:1,cp:3,gb:2,m:1,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:2,pa:9,ho:0 ,epc:1.1,epoc:3.2,ep:4.8,ebu:-1.0},
        { name:'Matthew Carroll', rating:6.6, tog:85, k:12,hb:9,d:21,de:66.7,mg:431,i50:7,cp:5,gb:4,m:5,im:2,cm:1,sg:1,g:1,b:0,xs:5.4,xsr:0.6,ga:0,si:5,tk:0,pa:14,ho:0 ,epc:0.7,epoc:2.9,ep:4.6,ebu:-0.1},
        { name:'Ben Ainsworth', rating:5.2, tog:78, k:6,hb:8,d:14,de:64.3,mg:140,i50:3,cp:5,gb:4,m:2,im:0,cm:0,sg:1,g:0,b:0,xs:2.4,xsr:-2.4,ga:2,si:6,tk:2,pa:11,ho:0 ,epc:0.2,epoc:1.8,ep:4.0,ebu:-0.9},
        { name:'Lachlan Cowan', rating:4.9, tog:71, k:5,hb:5,d:10,de:80.0,mg:218,i50:1,cp:2,gb:1,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:3,pa:7,ho:0 ,epc:0.2,epoc:3.8,ep:1.1,ebu:0.9},
        { name:'Harry Dean', rating:4.7, tog:72, k:5,hb:1,d:6,de:83.3,mg:122,i50:1,cp:1,gb:0,m:4,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:5,ho:0 ,epc:0.8,epoc:3.0,ep:2.4,ebu:2.7},
        { name:'Ashton Moir', rating:4.5, tog:69, k:3,hb:4,d:7,de:71.4,mg:55,i50:0,cp:1,gb:1,m:2,im:0,cm:0,sg:2,g:2,b:0,xs:7.0,xsr:5.0,ga:0,si:5,tk:0,pa:8,ho:0 ,epc:0,epoc:4.6,ep:1.6,ebu:3.6},
        { name:'Francis Evans', rating:3.8, tog:79, k:4,hb:4,d:8,de:75.0,mg:128,i50:0,cp:4,gb:4,m:2,im:0,cm:0,sg:3,g:1,b:1,xs:5.9,xsr:1.1,ga:0,si:4,tk:5,pa:23,ho:0 ,epc:0,epoc:2.1,ep:3.5,ebu:3.1},
        { name:'Will Hayward', rating:2.9, tog:78, k:11,hb:10,d:21,de:61.9,mg:309,i50:4,cp:7,gb:4,m:9,im:1,cm:1,sg:4,g:0,b:2,xs:9.3,xsr:-7.3,ga:0,si:10,tk:3,pa:8,ho:0 ,epc:0,epoc:2.6,ep:7.2,ebu:-3.2},
        { name:'Talor Byrne', rating:2.0, tog:67, k:2,hb:3,d:5,de:60.0,mg:34,i50:0,cp:3,gb:2,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:10,ho:0 ,epc:0.2,epoc:2.1,ep:2.7,ebu:0.8},
      ]},
      R8: { opponent: 'St Kilda', venue: 'Marvel', players: [
        { name:'Adam Saad', rating:17.1, tog:79, k:13,hb:3,d:16,de:93.8,mg:312,i50:4,cp:4,gb:4,m:3,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:3,pa:7,ho:0 ,epc:0.1,epoc:15.0,ep:4.2,ebu:8.7},
        { name:'Ben Ainsworth', rating:13.9, tog:82, k:13,hb:9,d:22,de:77.3,mg:336,i50:5,cp:5,gb:5,m:6,im:0,cm:0,sg:3,g:2,b:1,xs:9.3,xsr:3.7,ga:1,si:9,tk:2,pa:7,ho:0 ,epc:0.6,epoc:10.4,ep:3.2,ebu:7.6},
        { name:'Nic Newman', rating:12.0, tog:86, k:22,hb:6,d:28,de:89.3,mg:627,i50:2,cp:1,gb:1,m:13,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:2,pa:8,ho:0 ,epc:1.7,epoc:7.9,ep:3.4,ebu:6.3},
        { name:'Oliver Florent', rating:10.1, tog:89, k:17,hb:13,d:30,de:70.0,mg:572,i50:2,cp:10,gb:8,m:9,im:0,cm:0,sg:1,g:0,b:0,xs:5.3,xsr:-5.3,ga:0,si:10,tk:1,pa:10,ho:0 ,epc:1.0,epoc:6.0,ep:6.3,ebu:3.1},
        { name:'Francis Evans', rating:9.8, tog:75, k:8,hb:4,d:12,de:66.7,mg:195,i50:2,cp:8,gb:4,m:3,im:0,cm:1,sg:3,g:1,b:2,xs:8.0,xsr:0,ga:0,si:7,tk:3,pa:13,ho:0 ,epc:0.7,epoc:7.5,ep:5.7,ebu:1.9},
        { name:'Matthew Carroll', rating:9.5, tog:75, k:9,hb:3,d:12,de:83.3,mg:273,i50:4,cp:4,gb:2,m:5,im:1,cm:1,sg:1,g:1,b:0,xs:5.8,xsr:0.2,ga:0,si:5,tk:0,pa:8,ho:0 ,epc:0,epoc:8.3,ep:5.7,ebu:3.4},
        { name:'Mitch McGovern', rating:9.5, tog:76, k:7,hb:4,d:11,de:63.6,mg:177,i50:0,cp:5,gb:5,m:5,im:0,cm:0,sg:3,g:1,b:2,xs:7.2,xsr:0.8,ga:0,si:6,tk:1,pa:9,ho:0 ,epc:0,epoc:8.1,ep:5.0,ebu:1.7},
        { name:'Nick Haynes', rating:8.9, tog:89, k:18,hb:3,d:21,de:81.0,mg:411,i50:0,cp:1,gb:1,m:9,im:4,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:1,pa:8,ho:0 ,epc:0,epoc:9.3,ep:4.6,ebu:4.0},
        { name:'Zac Williams', rating:7.1, tog:80, k:13,hb:5,d:18,de:72.2,mg:412,i50:2,cp:5,gb:4,m:4,im:0,cm:0,sg:1,g:0,b:1,xs:3.9,xsr:-2.9,ga:0,si:5,tk:1,pa:7,ho:0 ,epc:0.4,epoc:4.3,ep:2.7,ebu:2.3},
        { name:'Adam Cerra', rating:6.9, tog:67, k:8,hb:17,d:25,de:80.0,mg:112,i50:3,cp:11,gb:8,m:7,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:10,tk:4,pa:11,ho:0 ,epc:3.2,epoc:2.1,ep:8.0,ebu:-1.7},
        { name:'Jagga Smith', rating:6.8, tog:75, k:11,hb:10,d:21,de:81.0,mg:192,i50:2,cp:6,gb:3,m:6,im:0,cm:0,sg:1,g:0,b:1,xs:2.9,xsr:-1.9,ga:1,si:7,tk:1,pa:13,ho:0 ,epc:3.4,epoc:3.3,ep:4.0,ebu:2.7},
        { name:'Oliver Hollands', rating:6.7, tog:81, k:7,hb:10,d:17,de:88.2,mg:193,i50:2,cp:4,gb:4,m:6,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:2,si:8,tk:2,pa:17,ho:0 ,epc:1.1,epoc:3.4,ep:2.3,ebu:2.8},
        { name:'Sam Walsh', rating:6.5, tog:76, k:10,hb:14,d:24,de:70.8,mg:280,i50:4,cp:8,gb:5,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:7,tk:5,pa:18,ho:0 ,epc:1.9,epoc:0.3,ep:3.9,ebu:-1.7},
        { name:'Brodie Kemp', rating:6.0, tog:93, k:14,hb:2,d:16,de:50.0,mg:255,i50:2,cp:3,gb:1,m:8,im:0,cm:2,sg:8,g:3,b:3,xs:29.1,xsr:-8.1,ga:0,si:9,tk:3,pa:5,ho:0 ,epc:0,epoc:5.3,ep:7.9,ebu:-0.8},
        { name:'Liam Reidy', rating:6.0, tog:50, k:3,hb:3,d:6,de:66.7,mg:33,i50:1,cp:2,gb:1,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:3,tk:2,pa:8,ho:2 ,epc:0.1,epoc:4.0,ep:1.7,ebu:2.9},
        { name:'Will Hayward', rating:6.0, tog:81, k:5,hb:8,d:13,de:76.9,mg:159,i50:3,cp:4,gb:3,m:4,im:0,cm:0,sg:2,g:0,b:1,xs:4.6,xsr:-3.6,ga:0,si:7,tk:2,pa:6,ho:0 ,epc:0,epoc:2.8,ep:3.2,ebu:-0.4},
        { name:'Jacob Weitering', rating:5.9, tog:93, k:9,hb:4,d:13,de:84.6,mg:148,i50:0,cp:3,gb:2,m:8,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:0,pa:0,ho:0 ,epc:0,epoc:6.3,ep:3.1,ebu:0.6},
        { name:'Matthew Cottrell', rating:5.3, tog:85, k:9,hb:3,d:12,de:83.3,mg:210,i50:2,cp:3,gb:2,m:4,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:2,pa:9,ho:0 ,epc:1.1,epoc:3.6,ep:2.5,ebu:2.1},
        { name:'Lachlan Cowan', rating:5.3, tog:72, k:4,hb:4,d:8,de:87.5,mg:185,i50:3,cp:2,gb:2,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:3,tk:1,pa:10,ho:0 ,epc:2.3,epoc:1.8,ep:1.7,ebu:3.0},
        { name:'Patrick Cripps', rating:5.3, tog:80, k:8,hb:6,d:14,de:71.4,mg:232,i50:3,cp:5,gb:2,m:3,im:1,cm:0,sg:1,g:1,b:0,xs:3.8,xsr:2.2,ga:0,si:4,tk:1,pa:6,ho:0 ,epc:-1.9,epoc:2.2,ep:4.2,ebu:-2.0},
        { name:'Harry McKay', rating:4.3, tog:97, k:8,hb:4,d:12,de:58.3,mg:161,i50:2,cp:7,gb:5,m:5,im:0,cm:1,sg:3,g:0,b:2,xs:6.4,xsr:-4.4,ga:0,si:5,tk:0,pa:4,ho:0 ,epc:0,epoc:1.6,ep:6.3,ebu:-4.0},
        { name:'Marc Pittonet', rating:3.4, tog:54, k:3,hb:1,d:4,de:50.0,mg:77,i50:1,cp:3,gb:1,m:1,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:2,pa:10,ho:5 ,epc:0.9,epoc:1.1,ep:1.8,ebu:1.6},
        { name:'Harry Dean', rating:2.6, tog:65, k:7,hb:1,d:8,de:62.5,mg:121,i50:1,cp:2,gb:1,m:5,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:6,ho:0 ,epc:0,epoc:0.4,ep:2.6,ebu:-1.4},
      ]},
      R9: { opponent: 'Brisbane', venue: 'Gabba', players: [
        { name:'Patrick Cripps', rating:23.8, tog:86, k:9,hb:23,d:32,de:78.1,mg:396,i50:4,cp:18,gb:15,m:2,im:0,cm:0,sg:1,g:1,b:0,xs:3.3,xsr:2.7,ga:1,si:8,tk:5,pa:18,ho:0 ,epc:6.7,epoc:11.2,ep:9.6,ebu:8.2},
        { name:'Harry McKay', rating:17.9, tog:82, k:11,hb:10,d:21,de:76.2,mg:355,i50:3,cp:10,gb:4,m:10,im:1,cm:4,sg:5,g:3,b:2,xs:15.1,xsr:4.9,ga:1,si:9,tk:2,pa:4,ho:0 ,epc:0.1,epoc:15.5,ep:11.5,ebu:4.6},
        { name:'Will Hayward', rating:14.9, tog:84, k:11,hb:11,d:22,de:68.2,mg:347,i50:3,cp:10,gb:6,m:10,im:0,cm:3,sg:6,g:3,b:2,xs:16.2,xsr:3.8,ga:0,si:9,tk:2,pa:14,ho:0 ,epc:-0.5,epoc:12.5,ep:10.3,ebu:2.9},
        { name:'George Hewett', rating:14.5, tog:75, k:12,hb:8,d:20,de:95.0,mg:291,i50:6,cp:5,gb:2,m:4,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:2,si:8,tk:4,pa:23,ho:0 ,epc:4.6,epoc:7.7,ep:3.8,ebu:9.9},
        { name:'Jagga Smith', rating:13.3, tog:83, k:10,hb:15,d:25,de:88.0,mg:234,i50:3,cp:9,gb:8,m:1,im:0,cm:0,sg:1,g:1,b:0,xs:3.3,xsr:2.7,ga:1,si:4,tk:3,pa:17,ho:0 ,epc:4.0,epoc:9.1,ep:5.4,ebu:6.6},
        { name:'Sam Walsh', rating:13.0, tog:81, k:16,hb:13,d:29,de:75.9,mg:523,i50:8,cp:6,gb:6,m:5,im:0,cm:0,sg:1,g:0,b:0,xs:2.5,xsr:-2.5,ga:2,si:13,tk:3,pa:17,ho:0 ,epc:0.6,epoc:7.6,ep:4.5,ebu:6.0},
        { name:'Oliver Hollands', rating:11.7, tog:84, k:16,hb:7,d:23,de:73.9,mg:454,i50:5,cp:6,gb:6,m:4,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:1,pa:19,ho:0 ,epc:0.9,epoc:7.7,ep:4.4,ebu:4.2},
        { name:'Nic Newman', rating:11.6, tog:86, k:17,hb:5,d:22,de:95.5,mg:427,i50:1,cp:2,gb:1,m:6,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:0,pa:19,ho:0 ,epc:0.4,epoc:9.6,ep:2.6,ebu:7.7},
        { name:'Mitch McGovern', rating:10.9, tog:86, k:5,hb:2,d:7,de:71.4,mg:123,i50:2,cp:3,gb:0,m:2,im:0,cm:2,sg:4,g:3,b:1,xs:14.9,xsr:4.1,ga:0,si:4,tk:2,pa:12,ho:0 ,epc:0,epoc:8.2,ep:5.5,ebu:2.9},
        { name:'Adam Cerra', rating:9.5, tog:76, k:12,hb:11,d:23,de:69.6,mg:277,i50:3,cp:6,gb:5,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:2,pa:13,ho:0 ,epc:2.7,epoc:3.3,ep:5.1,ebu:0.9},
        { name:'Ben Ainsworth', rating:9.4, tog:79, k:13,hb:8,d:21,de:71.4,mg:347,i50:3,cp:6,gb:5,m:7,im:0,cm:0,sg:5,g:2,b:1,xs:15.0,xsr:-2.0,ga:0,si:7,tk:1,pa:13,ho:0 ,epc:-0.8,epoc:7.2,ep:5.2,ebu:2.6},
        { name:'Jacob Weitering', rating:7.5, tog:100, k:7,hb:3,d:10,de:90.0,mg:185,i50:0,cp:2,gb:0,m:6,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:1,pa:3,ho:0 ,epc:0,epoc:6.4,ep:3.3,ebu:-0.9},
        { name:'Harry Dean', rating:7.3, tog:75, k:3,hb:5,d:8,de:100,mg:95,i50:0,cp:2,gb:1,m:3,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:4,ho:0 ,epc:0.3,epoc:4.3,ep:2.3,ebu:2.0},
        { name:'Zac Williams', rating:7.2, tog:65, k:8,hb:2,d:10,de:80.0,mg:344,i50:5,cp:4,gb:2,m:3,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:4,tk:1,pa:8,ho:0 ,epc:3.0,epoc:2.9,ep:4.2,ebu:4.0},
        { name:'Nick Haynes', rating:6.6, tog:80, k:7,hb:7,d:14,de:64.3,mg:207,i50:2,cp:3,gb:3,m:3,im:0,cm:0,sg:1,g:0,b:0,xs:2.9,xsr:-2.9,ga:0,si:1,tk:4,pa:13,ho:0 ,epc:0,epoc:4.9,ep:4.0,ebu:-0.2},
        { name:'Lachlan Cowan', rating:6.4, tog:78, k:9,hb:7,d:16,de:62.5,mg:269,i50:2,cp:4,gb:2,m:4,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:2,tk:1,pa:6,ho:0 ,epc:1.6,epoc:3.5,ep:4.5,ebu:0.5},
        { name:'Oliver Florent', rating:5.5, tog:73, k:6,hb:10,d:16,de:68.8,mg:77,i50:2,cp:7,gb:6,m:2,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:11,ho:0 ,epc:0.4,epoc:3.7,ep:5.5,ebu:-0.9},
        { name:'Matthew Carroll', rating:5.4, tog:66, k:9,hb:3,d:12,de:75.0,mg:303,i50:3,cp:5,gb:3,m:3,im:1,cm:1,sg:1,g:0,b:0,xs:1.4,xsr:-1.4,ga:2,si:6,tk:0,pa:7,ho:0 ,epc:0.6,epoc:6.2,ep:4.0,ebu:3.7},
        { name:'Billy Wilson', rating:5.3, tog:49, k:4,hb:6,d:10,de:100,mg:163,i50:1,cp:3,gb:3,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:1,pa:10,ho:0 ,epc:0.1,epoc:2.4,ep:1.7,ebu:2.7},
        { name:'Francis Evans', rating:5.2, tog:76, k:6,hb:10,d:16,de:62.5,mg:262,i50:3,cp:7,gb:6,m:4,im:0,cm:1,sg:1,g:0,b:1,xs:2.6,xsr:-1.6,ga:0,si:5,tk:1,pa:8,ho:0 ,epc:0,epoc:3.5,ep:6.3,ebu:-2.3},
        { name:'Adam Saad', rating:4.8, tog:82, k:9,hb:7,d:16,de:68.8,mg:268,i50:0,cp:2,gb:2,m:3,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:8,ho:0 ,epc:0.5,epoc:1.0,ep:2.9,ebu:-0.8},
        { name:'Marc Pittonet', rating:2.4, tog:74, k:1,hb:9,d:10,de:60.0,mg:-16,i50:0,cp:6,gb:4,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:1,pa:9,ho:28 ,epc:-0.9,epoc:1.1,ep:3.1,ebu:-2.1},
        { name:'Brodie Kemp', rating:-4.8, tog:80, k:6,hb:3,d:9,de:44.4,mg:82,i50:0,cp:2,gb:1,m:5,im:0,cm:1,sg:4,g:0,b:1,xs:14.0,xsr:-13.0,ga:1,si:4,tk:1,pa:12,ho:0 ,epc:0,epoc:-8.0,ep:3.9,ebu:-8.4},
      ]},
      R10: { opponent: 'Western Bulldogs', venue: 'Marvel', players: [
        { name:'Oliver Florent', rating:15.8, tog:95, k:19,hb:9,d:28,de:92.9,mg:457,i50:1,cp:9,gb:4,m:11,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:4,pa:14,ho:0 ,epc:0.3,epoc:13.9,ep:8.4,ebu:5.5},
        { name:'Matthew Carroll', rating:14.8, tog:75, k:11,hb:5,d:16,de:100,mg:379,i50:6,cp:4,gb:3,m:10,im:1,cm:1,sg:3,g:3,b:0,xs:10.8,xsr:7.2,ga:0,si:6,tk:2,pa:8,ho:0 ,epc:0,epoc:13.9,ep:3.6,ebu:11.6},
        { name:'Marc Pittonet', rating:14.7, tog:68, k:4,hb:6,d:10,de:60.0,mg:51,i50:1,cp:9,gb:3,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:5,pa:13,ho:20 ,epc:7.4,epoc:2.9,ep:4.3,ebu:1.9},
        { name:'Patrick Cripps', rating:14.1, tog:78, k:12,hb:17,d:29,de:69.0,mg:298,i50:5,cp:17,gb:9,m:4,im:0,cm:0,sg:2,g:2,b:0,xs:9.0,xsr:3.0,ga:0,si:7,tk:5,pa:16,ho:0 ,epc:8.5,epoc:1.7,ep:8.6,ebu:5.3},
        { name:'Brodie Kemp', rating:9.6, tog:85, k:7,hb:6,d:13,de:84.6,mg:91,i50:1,cp:4,gb:4,m:5,im:0,cm:0,sg:2,g:1,b:1,xs:5.8,xsr:1.2,ga:0,si:6,tk:2,pa:7,ho:0 ,epc:0,epoc:7.3,ep:4.1,ebu:4.5},
        { name:'Nic Newman', rating:8.1, tog:89, k:16,hb:5,d:21,de:85.7,mg:328,i50:1,cp:3,gb:1,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:2,pa:12,ho:0 ,epc:1.6,epoc:4.9,ep:3.5,ebu:4.4},
        { name:'Jack Ison', rating:8.0, tog:79, k:12,hb:3,d:15,de:73.3,mg:411,i50:4,cp:5,gb:4,m:6,im:0,cm:0,sg:3,g:1,b:2,xs:10.5,xsr:-2.5,ga:1,si:6,tk:1,pa:5,ho:0 ,epc:-0.3,epoc:7.2,ep:4.4,ebu:4.1},
        { name:'Ben Ainsworth', rating:7.9, tog:80, k:11,hb:5,d:16,de:81.3,mg:308,i50:5,cp:3,gb:0,m:4,im:0,cm:0,sg:1,g:1,b:0,xs:3.2,xsr:2.8,ga:0,si:5,tk:3,pa:13,ho:0 ,epc:1.0,epoc:3.1,ep:1.7,ebu:4.0},
        { name:'Zac Williams', rating:7.8, tog:75, k:11,hb:8,d:19,de:68.4,mg:230,i50:1,cp:5,gb:5,m:6,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:2,pa:7,ho:0 ,epc:0.5,epoc:5.5,ep:3.6,ebu:3.4},
        { name:'Harry McKay', rating:7.6, tog:82, k:11,hb:3,d:14,de:57.1,mg:170,i50:4,cp:13,gb:1,m:4,im:1,cm:2,sg:4,g:2,b:2,xs:16.7,xsr:-2.7,ga:1,si:7,tk:2,pa:9,ho:1 ,epc:1.5,epoc:6.0,ep:11.0,ebu:-2.5},
        { name:'Lachlan Cowan', rating:7.5, tog:85, k:18,hb:2,d:20,de:75.0,mg:514,i50:2,cp:3,gb:1,m:7,im:3,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:8,ho:0 ,epc:0.9,epoc:6.2,ep:4.0,ebu:0.4},
        { name:'Oliver Hollands', rating:7.1, tog:80, k:14,hb:3,d:17,de:94.1,mg:237,i50:2,cp:4,gb:2,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:5,pa:15,ho:0 ,epc:-1.0,epoc:8.4,ep:3.3,ebu:7.4},
        { name:'Francis Evans', rating:6.3, tog:77, k:6,hb:9,d:15,de:46.7,mg:217,i50:4,cp:7,gb:6,m:2,im:0,cm:0,sg:1,g:0,b:0,xs:2.1,xsr:-2.1,ga:1,si:4,tk:4,pa:15,ho:0 ,epc:0,epoc:0.9,ep:6.1,ebu:-5.4},
        { name:'Jagga Smith', rating:6.2, tog:81, k:14,hb:11,d:25,de:64.0,mg:286,i50:1,cp:8,gb:7,m:6,im:0,cm:0,sg:1,g:0,b:0,xs:1.8,xsr:-1.8,ga:0,si:8,tk:3,pa:9,ho:0 ,epc:4.4,epoc:0.3,ep:5.5,ebu:-0.1},
        { name:'Billy Wilson', rating:5.8, tog:72, k:11,hb:8,d:19,de:73.7,mg:350,i50:2,cp:4,gb:4,m:8,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:2,pa:9,ho:0 ,epc:0.9,epoc:3.5,ep:3.6,ebu:1.7},
        { name:'Nick Haynes', rating:5.6, tog:70, k:11,hb:6,d:17,de:88.2,mg:275,i50:1,cp:4,gb:2,m:7,im:2,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:0,ho:0 ,epc:0,epoc:5.2,ep:4.6,ebu:1.1},
        { name:'Adam Cerra', rating:5.3, tog:71, k:12,hb:5,d:17,de:82.4,mg:295,i50:5,cp:5,gb:3,m:5,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:3,tk:1,pa:12,ho:0 ,epc:0.5,epoc:4.0,ep:2.7,ebu:1.6},
        { name:'Sam Walsh', rating:5.2, tog:82, k:8,hb:17,d:25,de:64.0,mg:268,i50:3,cp:11,gb:10,m:4,im:0,cm:0,sg:2,g:0,b:1,xs:4.8,xsr:-3.8,ga:0,si:7,tk:2,pa:13,ho:0 ,epc:3.5,epoc:-1.0,ep:6.5,ebu:-1.9},
        { name:'Jacob Weitering', rating:4.4, tog:86, k:7,hb:5,d:12,de:75.0,mg:30,i50:0,cp:4,gb:3,m:5,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:3,ho:0 ,epc:0,epoc:3.8,ep:4.4,ebu:-1.8},
        { name:'George Hewett', rating:4.3, tog:66, k:5,hb:9,d:14,de:71.4,mg:127,i50:1,cp:6,gb:4,m:1,im:0,cm:0,sg:1,g:0,b:1,xs:3.8,xsr:-2.8,ga:0,si:5,tk:5,pa:14,ho:0 ,epc:1.7,epoc:0.7,ep:4.1,ebu:-2.0},
        { name:'Harry Dean', rating:3.9, tog:71, k:8,hb:4,d:12,de:83.3,mg:108,i50:0,cp:2,gb:2,m:7,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:1,pa:9,ho:0 ,epc:0,epoc:2.9,ep:2.9,ebu:-0.4},
        { name:'Will Hayward', rating:1.5, tog:81, k:15,hb:4,d:19,de:52.6,mg:296,i50:4,cp:7,gb:4,m:10,im:0,cm:1,sg:3,g:0,b:2,xs:8.6,xsr:-6.6,ga:0,si:3,tk:1,pa:8,ho:0 ,epc:0,epoc:-1.6,ep:5.2,ebu:-6.8},
        { name:'Mitch McGovern', rating:0.8, tog:72, k:4,hb:2,d:6,de:50.0,mg:90,i50:1,cp:3,gb:2,m:0,im:0,cm:0,sg:1,g:0,b:1,xs:3.7,xsr:-2.7,ga:0,si:4,tk:2,pa:10,ho:0 ,epc:0,epoc:-1.5,ep:2.2,ebu:-2.8},
      ]},
      R11: { opponent: 'Port Adelaide', venue: 'Adelaide Oval', players: [
        { name:'Will Hayward', rating:21.1, tog:85, k:14,hb:5,d:19,de:84.2,mg:532,i50:6,cp:5,gb:3,m:4,im:1,cm:1,sg:2,g:2,b:0,xs:5.9,xsr:6.1,ga:0,si:5,tk:5,pa:16,ho:0 ,epc:0.2,epoc:19.7,ep:5.0,ebu:13.3},
        { name:'George Hewett', rating:17.2, tog:71, k:11,hb:15,d:26,de:80.8,mg:336,i50:6,cp:14,gb:8,m:1,im:0,cm:1,sg:2,g:1,b:1,xs:6.8,xsr:0.2,ga:1,si:8,tk:3,pa:13,ho:0 ,epc:2.7,epoc:8.7,ep:10.1,ebu:1.6},
        { name:'Sam Walsh', rating:13.7, tog:75, k:10,hb:18,d:28,de:85.7,mg:291,i50:2,cp:5,gb:3,m:5,im:0,cm:0,sg:1,g:1,b:0,xs:2.8,xsr:3.2,ga:1,si:8,tk:2,pa:18,ho:0 ,epc:2.0,epoc:9.3,ep:4.4,ebu:6.5},
        { name:'Brodie Kemp', rating:13.2, tog:91, k:6,hb:8,d:14,de:85.7,mg:161,i50:2,cp:5,gb:5,m:7,im:0,cm:0,sg:2,g:2,b:0,xs:7.8,xsr:4.2,ga:1,si:6,tk:0,pa:1,ho:0 ,epc:0,epoc:13.2,ep:6.8,ebu:7.3},
        { name:'Jagga Smith', rating:13.1, tog:78, k:9,hb:18,d:27,de:85.2,mg:248,i50:4,cp:11,gb:8,m:2,im:0,cm:0,sg:1,g:0,b:1,xs:3.9,xsr:-2.9,ga:3,si:15,tk:1,pa:4,ho:0 ,epc:3.8,epoc:6.5,ep:6.5,ebu:3.7},
        { name:'Francis Evans', rating:11.9, tog:84, k:11,hb:8,d:19,de:78.9,mg:266,i50:1,cp:5,gb:3,m:4,im:1,cm:0,sg:1,g:1,b:0,xs:2.9,xsr:3.1,ga:1,si:8,tk:1,pa:16,ho:0 ,epc:1.1,epoc:9.2,ep:5.2,ebu:3.6},
        { name:'Oliver Florent', rating:10.8, tog:83, k:18,hb:8,d:26,de:84.6,mg:567,i50:3,cp:2,gb:2,m:4,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:7,tk:3,pa:11,ho:0 ,epc:1.4,epoc:4.9,ep:1.2,ebu:5.0},
        { name:'Ben Ainsworth', rating:10.6, tog:75, k:6,hb:11,d:17,de:88.2,mg:232,i50:2,cp:4,gb:4,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:1,pa:5,ho:0 ,epc:-0.1,epoc:9.2,ep:4.5,ebu:4.7},
        { name:'Nic Newman', rating:10.2, tog:86, k:13,hb:8,d:21,de:90.5,mg:364,i50:2,cp:2,gb:2,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:3,pa:11,ho:0 ,epc:0,epoc:8.7,ep:1.2,ebu:7.7},
        { name:'Nick Haynes', rating:9.6, tog:89, k:12,hb:6,d:18,de:83.3,mg:142,i50:0,cp:4,gb:4,m:8,im:5,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:4,ho:0 ,epc:0,epoc:8.8,ep:5.8,ebu:0.6},
        { name:'Patrick Cripps', rating:9.6, tog:85, k:13,hb:19,d:32,de:50.0,mg:275,i50:2,cp:17,gb:11,m:3,im:0,cm:0,sg:3,g:1,b:2,xs:12.2,xsr:-4.2,ga:0,si:10,tk:5,pa:12,ho:0 ,epc:2.1,epoc:2.3,ep:10.6,ebu:-3.3},
        { name:'Harry McKay', rating:9.4, tog:84, k:13,hb:6,d:19,de:68.4,mg:318,i50:1,cp:6,gb:2,m:9,im:2,cm:2,sg:5,g:1,b:2,xs:11.4,xsr:-3.4,ga:0,si:9,tk:1,pa:6,ho:3 ,epc:3.8,epoc:3.5,ep:9.2,ebu:-2.4},
        { name:'Lachlan Cowan', rating:9.0, tog:83, k:10,hb:4,d:14,de:85.7,mg:206,i50:0,cp:6,gb:3,m:8,im:3,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:5,pa:10,ho:0 ,epc:0,epoc:8.6,ep:7.0,ebu:2.0},
        { name:'Billy Wilson', rating:8.7, tog:80, k:10,hb:12,d:22,de:81.8,mg:430,i50:2,cp:5,gb:4,m:3,im:0,cm:0,sg:1,g:0,b:1,xs:2.7,xsr:-1.7,ga:0,si:6,tk:1,pa:7,ho:0 ,epc:-0.5,epoc:5.7,ep:3.2,ebu:2.9},
        { name:'Harry Dean', rating:8.5, tog:81, k:8,hb:4,d:12,de:83.3,mg:309,i50:3,cp:3,gb:1,m:7,im:3,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:4,ho:0 ,epc:0,epoc:6.1,ep:4.8,ebu:-0.7},
        { name:'Marc Pittonet', rating:6.7, tog:77, k:5,hb:7,d:12,de:66.7,mg:16,i50:0,cp:2,gb:1,m:2,im:0,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:6,pa:9,ho:21 ,epc:3.8,epoc:0.2,ep:2.2,ebu:-1.1},
        { name:'Adam Cerra', rating:6.5, tog:81, k:11,hb:6,d:17,de:70.6,mg:265,i50:3,cp:5,gb:5,m:6,im:1,cm:0,sg:1,g:0,b:0,xs:3.1,xsr:-3.1,ga:1,si:4,tk:1,pa:8,ho:0 ,epc:0.8,epoc:3.1,ep:4.4,ebu:0.8},
        { name:'Wade Derksen', rating:5.4, tog:89, k:10,hb:5,d:15,de:73.3,mg:252,i50:0,cp:2,gb:1,m:7,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:7,ho:0 ,epc:0,epoc:5.7,ep:2.1,ebu:1.9},
        { name:'Mitch McGovern', rating:4.2, tog:79, k:10,hb:2,d:12,de:66.7,mg:442,i50:5,cp:1,gb:0,m:8,im:2,cm:1,sg:5,g:2,b:1,xs:16.1,xsr:-3.1,ga:1,si:4,tk:1,pa:9,ho:0 ,epc:0,epoc:3.5,ep:4.4,ebu:0.9},
        { name:'Jack Ison', rating:3.7, tog:75, k:11,hb:6,d:17,de:47.1,mg:246,i50:2,cp:7,gb:6,m:4,im:0,cm:0,sg:4,g:1,b:3,xs:15.3,xsr:-6.3,ga:2,si:9,tk:1,pa:12,ho:0 ,epc:-1.0,epoc:1.0,ep:4.6,ebu:-1.6},
        { name:'Matthew Carroll', rating:0.2, tog:4, k:0,hb:0,d:0,de:0,mg:0,i50:0,cp:0,gb:0,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:1,ho:0 ,epc:0,epoc:0,ep:0,ebu:0},
        { name:'Flynn Young', rating:0.2, tog:80, k:5,hb:4,d:9,de:55.6,mg:166,i50:2,cp:0,gb:0,m:3,im:0,cm:0,sg:1,g:0,b:1,xs:4.3,xsr:-3.3,ga:0,si:5,tk:2,pa:12,ho:0 ,epc:0,epoc:-1.7,ep:0,ebu:-2.3},
        { name:'Talor Byrne', rating:-0.9, tog:83, k:6,hb:2,d:8,de:62.5,mg:161,i50:2,cp:3,gb:1,m:3,im:0,cm:0,sg:3,g:1,b:2,xs:13.8,xsr:-5.8,ga:0,si:4,tk:0,pa:15,ho:0 ,epc:1.0,epoc:-2.7,ep:2.3,ebu:-2.7},
      ]},
      R12: { opponent: 'Geelong', venue: 'MCG', players: [
        { name:'Patrick Cripps', rating:21.2, tog:84, k:8,hb:22,d:30,de:76.7,mg:318,i50:3,cp:15,gb:7,m:2,im:0,cm:1,sg:1,g:1,b:0,xs:5.5,xsr:0.5,ga:0,si:7,tk:4,pa:12,ho:0 ,epc:9.1,epoc:6.3,ep:9.0,ebu:7.9},
        { name:'Marc Pittonet', rating:13.3, tog:65, k:5,hb:4,d:9,de:33.3,mg:36,i50:0,cp:8,gb:4,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:6,pa:9,ho:26 ,epc:3.3,epoc:4.9,ep:4.5,ebu:0.3},
        { name:'Jagga Smith', rating:13.0, tog:75, k:12,hb:15,d:27,de:59.3,mg:272,i50:6,cp:10,gb:9,m:4,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:3,pa:16,ho:0 ,epc:7.3,epoc:2.6,ep:7.3,ebu:2.2},
        { name:'Will Hayward', rating:10.8, tog:74, k:11,hb:6,d:17,de:64.7,mg:324,i50:2,cp:4,gb:1,m:7,im:1,cm:2,sg:4,g:3,b:1,xs:11.4,xsr:7.6,ga:0,si:7,tk:0,pa:6,ho:0 ,epc:-0.6,epoc:12.8,ep:5.3,ebu:6.0},
        { name:'Flynn Young', rating:10.2, tog:75, k:5,hb:2,d:7,de:71.4,mg:150,i50:1,cp:4,gb:2,m:2,im:0,cm:0,sg:3,g:2,b:1,xs:10.8,xsr:2.2,ga:1,si:5,tk:1,pa:11,ho:0 ,epc:0.9,epoc:7.0,ep:3.5,ebu:4.4},
        { name:'Harry Dean', rating:10.0, tog:80, k:6,hb:9,d:15,de:86.7,mg:13,i50:0,cp:5,gb:4,m:3,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:4,pa:8,ho:0 ,epc:1.5,epoc:6.2,ep:5.6,ebu:1.4},
        { name:'Brodie Kemp', rating:9.5, tog:84, k:3,hb:6,d:9,de:77.8,mg:109,i50:0,cp:6,gb:5,m:2,im:0,cm:0,sg:2,g:2,b:0,xs:8.0,xsr:4.0,ga:0,si:5,tk:2,pa:12,ho:0 ,epc:0,epoc:7.1,ep:5.5,ebu:3.1},
        { name:'George Hewett', rating:9.5, tog:72, k:9,hb:13,d:22,de:86.4,mg:243,i50:3,cp:6,gb:4,m:2,im:0,cm:0,sg:2,g:1,b:1,xs:8.6,xsr:-1.6,ga:0,si:5,tk:3,pa:19,ho:0 ,epc:6.2,epoc:-1.2,ep:3.4,ebu:1.3},
        { name:'Nick Haynes', rating:9.1, tog:97, k:9,hb:5,d:14,de:78.6,mg:220,i50:1,cp:5,gb:2,m:4,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:1,pa:8,ho:0 ,epc:0,epoc:7.6,ep:3.7,ebu:2.4},
        { name:'Jacob Weitering', rating:9.0, tog:100, k:14,hb:5,d:19,de:94.7,mg:272,i50:0,cp:3,gb:3,m:11,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:5,ho:0 ,epc:0,epoc:8.7,ep:4.7,ebu:3.8},
        { name:'Talor Byrne', rating:8.9, tog:66, k:5,hb:1,d:6,de:66.7,mg:155,i50:2,cp:4,gb:2,m:0,im:0,cm:0,sg:2,g:1,b:0,xs:4.7,xsr:1.3,ga:0,si:2,tk:5,pa:15,ho:0 ,epc:0,epoc:7.9,ep:2.8,ebu:5.1},
        { name:'Lachlan Cowan', rating:8.8, tog:93, k:14,hb:6,d:20,de:80.0,mg:415,i50:1,cp:6,gb:5,m:9,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:0,pa:4,ho:0 ,epc:0.7,epoc:7.9,ep:6.1,ebu:2.5},
        { name:'Francis Evans', rating:8.6, tog:70, k:6,hb:3,d:9,de:77.8,mg:133,i50:2,cp:4,gb:3,m:1,im:0,cm:0,sg:1,g:0,b:0,xs:4.7,xsr:-4.7,ga:1,si:5,tk:5,pa:14,ho:0 ,epc:0.4,epoc:5.2,ep:2.7,ebu:2.9},
        { name:'Adam Cerra', rating:8.3, tog:74, k:14,hb:5,d:19,de:73.7,mg:460,i50:4,cp:5,gb:3,m:5,im:1,cm:0,sg:1,g:1,b:0,xs:4.0,xsr:2.0,ga:0,si:4,tk:2,pa:17,ho:0 ,epc:1.8,epoc:6.1,ep:3.3,ebu:5.7},
        { name:'Harry McKay', rating:8.1, tog:81, k:11,hb:5,d:16,de:75.0,mg:309,i50:2,cp:8,gb:0,m:4,im:1,cm:2,sg:3,g:0,b:2,xs:7.6,xsr:-5.6,ga:0,si:7,tk:2,pa:8,ho:1 ,epc:6.0,epoc:0.8,ep:7.1,ebu:-0.9},
        { name:'Billy Wilson', rating:7.0, tog:71, k:17,hb:5,d:22,de:72.7,mg:304,i50:2,cp:5,gb:3,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:3,pa:13,ho:0 ,epc:1.9,epoc:3.5,ep:3.5,ebu:1.9},
        { name:'Jack Ison', rating:6.9, tog:75, k:3,hb:3,d:6,de:83.3,mg:67,i50:1,cp:4,gb:2,m:3,im:0,cm:0,sg:1,g:1,b:0,xs:3.4,xsr:2.6,ga:2,si:6,tk:1,pa:13,ho:0 ,epc:0,epoc:6.2,ep:5.2,ebu:2.3},
        { name:'Nic Newman', rating:6.9, tog:79, k:14,hb:11,d:25,de:72.0,mg:421,i50:3,cp:6,gb:5,m:9,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:5,pa:17,ho:0 ,epc:-0.1,epoc:3.6,ep:4.6,ebu:0.7},
        { name:'Sam Walsh', rating:6.5, tog:79, k:13,hb:17,d:30,de:73.3,mg:317,i50:3,cp:11,gb:8,m:4,im:0,cm:0,sg:3,g:0,b:3,xs:9.3,xsr:-6.3,ga:0,si:7,tk:7,pa:19,ho:0 ,epc:0.1,epoc:-0.5,ep:5.3,ebu:-4.5},
        { name:'Oliver Florent', rating:6.5, tog:77, k:13,hb:6,d:19,de:78.9,mg:363,i50:3,cp:5,gb:4,m:3,im:1,cm:0,sg:1,g:0,b:1,xs:2.5,xsr:-1.5,ga:0,si:5,tk:3,pa:18,ho:0 ,epc:1.0,epoc:1.0,ep:2.0,ebu:1.5},
        { name:'Blake Acres', rating:3.6, tog:74, k:11,hb:9,d:20,de:70.0,mg:313,i50:1,cp:3,gb:2,m:5,im:0,cm:0,sg:1,g:0,b:1,xs:3.8,xsr:-2.8,ga:1,si:5,tk:2,pa:12,ho:0 ,epc:-0.5,epoc:2.3,ep:2.3,ebu:-0.5},
        { name:'Mitch McGovern', rating:2.4, tog:76, k:8,hb:1,d:9,de:33.3,mg:217,i50:2,cp:4,gb:3,m:5,im:1,cm:0,sg:3,g:0,b:2,xs:9.4,xsr:-7.4,ga:1,si:5,tk:2,pa:8,ho:0 ,epc:0,epoc:0.9,ep:4.7,ebu:-4.3},
        { name:'Ben Ainsworth', rating:0.6, tog:79, k:12,hb:13,d:25,de:64.0,mg:422,i50:6,cp:5,gb:4,m:4,im:0,cm:0,sg:2,g:0,b:2,xs:5.1,xsr:-3.1,ga:0,si:6,tk:4,pa:12,ho:0 ,epc:3.3,epoc:-5.6,ep:2.5,ebu:-4.7},
      ]},
      R13: { opponent: 'Essendon', venue: 'MCG', players: [
        { name:'George Hewett', rating:15.5, tog:78, k:11,hb:16,d:27,de:77.8,mg:215,i50:4,cp:11,gb:8,m:6,im:0,cm:0,sg:1,g:1,b:0,xs:4.8,xsr:1.2,ga:1,si:5,tk:4,pa:17,ho:0 ,epc:5.2,epoc:6.8,ep:7.3,ebu:4.5},
        { name:'Harry McKay', rating:14.5, tog:83, k:10,hb:6,d:16,de:68.8,mg:394,i50:4,cp:10,gb:4,m:7,im:1,cm:2,sg:5,g:3,b:2,xs:17.2,xsr:2.8,ga:0,si:6,tk:1,pa:6,ho:1 ,epc:2.9,epoc:10.3,ep:8.1,ebu:6.4},
        { name:'Blake Acres', rating:13.3, tog:87, k:13,hb:9,d:22,de:86.4,mg:369,i50:2,cp:6,gb:5,m:10,im:0,cm:1,sg:2,g:0,b:1,xs:4.5,xsr:-3.5,ga:1,si:5,tk:3,pa:10,ho:0 ,epc:-0.3,epoc:10.9,ep:4.3,ebu:7.1},
        { name:'Oliver Florent', rating:12.0, tog:78, k:12,hb:3,d:15,de:86.7,mg:319,i50:3,cp:3,gb:3,m:4,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:3,tk:1,pa:9,ho:0 ,epc:0,epoc:10.9,ep:2.3,ebu:9.5},
        { name:'Nic Newman', rating:11.6, tog:80, k:17,hb:6,d:23,de:87.0,mg:470,i50:2,cp:3,gb:2,m:6,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:2,pa:16,ho:0 ,epc:0,epoc:8.1,ep:2.4,ebu:6.3},
        { name:'Harry Dean', rating:11.5, tog:90, k:10,hb:5,d:15,de:86.7,mg:207,i50:0,cp:3,gb:3,m:8,im:4,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:0,pa:3,ho:0 ,epc:0,epoc:10.1,ep:6.3,ebu:1.9},
        { name:'Adam Cerra', rating:9.5, tog:73, k:12,hb:6,d:18,de:88.9,mg:376,i50:4,cp:4,gb:3,m:11,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:2,pa:17,ho:0 ,epc:2.2,epoc:5.9,ep:4.7,ebu:3.4},
        { name:'Ben Ainsworth', rating:9.2, tog:76, k:14,hb:6,d:20,de:65.0,mg:341,i50:2,cp:5,gb:5,m:6,im:0,cm:0,sg:2,g:1,b:1,xs:5.6,xsr:1.4,ga:0,si:4,tk:3,pa:18,ho:0 ,epc:1.6,epoc:4.8,ep:3.9,ebu:3.3},
        { name:'Nick Haynes', rating:9.1, tog:92, k:11,hb:6,d:17,de:88.2,mg:188,i50:0,cp:3,gb:2,m:8,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:3,ho:0 ,epc:0,epoc:8.6,ep:3.7,ebu:2.0},
        { name:'Billy Wilson', rating:8.5, tog:76, k:18,hb:6,d:24,de:75.0,mg:366,i50:1,cp:4,gb:3,m:6,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:14,ho:0 ,epc:2.1,epoc:2.7,ep:2.9,ebu:3.9},
        { name:'Marc Pittonet', rating:8.3, tog:71, k:5,hb:7,d:12,de:66.7,mg:79,i50:2,cp:9,gb:4,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:4,tk:4,pa:10,ho:23 ,epc:3.8,epoc:1.7,ep:6.7,ebu:0.5},
        { name:'Brodie Kemp', rating:7.7, tog:90, k:9,hb:2,d:11,de:63.6,mg:234,i50:3,cp:2,gb:2,m:7,im:1,cm:0,sg:3,g:2,b:1,xs:10.5,xsr:2.5,ga:2,si:6,tk:2,pa:10,ho:0 ,epc:0,epoc:5.0,ep:2.8,ebu:3.0},
        { name:'Flynn Young', rating:7.4, tog:71, k:6,hb:6,d:12,de:83.3,mg:211,i50:5,cp:3,gb:2,m:4,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:1,pa:9,ho:0 ,epc:0,epoc:3.8,ep:2.7,ebu:0.8},
        { name:'Jagga Smith', rating:7.4, tog:72, k:6,hb:18,d:24,de:70.8,mg:108,i50:1,cp:9,gb:8,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:0,pa:13,ho:0 ,epc:0.9,epoc:2.9,ep:5.3,ebu:-0.7},
        { name:'Sam Walsh', rating:7.0, tog:76, k:6,hb:18,d:24,de:87.5,mg:227,i50:3,cp:3,gb:2,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:4,pa:22,ho:0 ,epc:-1.6,epoc:3.7,ep:1.4,ebu:2.5},
        { name:'Lachlan Cowan', rating:7.0, tog:78, k:9,hb:4,d:13,de:69.2,mg:244,i50:1,cp:2,gb:2,m:6,im:4,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:7,ho:0 ,epc:0,epoc:7.1,ep:5.7,ebu:0.0},
        { name:'Will Hayward', rating:6.0, tog:79, k:9,hb:8,d:17,de:76.5,mg:198,i50:0,cp:4,gb:2,m:3,im:0,cm:0,sg:1,g:1,b:0,xs:2.6,xsr:3.4,ga:0,si:2,tk:1,pa:10,ho:0 ,epc:-0.1,epoc:3.7,ep:4.0,ebu:2.5},
        { name:'Patrick Cripps', rating:5.9, tog:86, k:10,hb:13,d:23,de:60.9,mg:300,i50:4,cp:6,gb:3,m:4,im:0,cm:1,sg:2,g:0,b:1,xs:6.3,xsr:-5.3,ga:0,si:5,tk:5,pa:16,ho:0 ,epc:1.3,epoc:0.1,ep:4.1,ebu:-0.7},
        { name:'Wade Derksen', rating:5.6, tog:85, k:6,hb:9,d:15,de:66.7,mg:153,i50:0,cp:6,gb:6,m:4,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:4,ho:0 ,epc:0,epoc:4.3,ep:7.1,ebu:-2.1},
        { name:'Francis Evans', rating:5.3, tog:73, k:9,hb:2,d:11,de:81.8,mg:185,i50:1,cp:3,gb:2,m:2,im:0,cm:0,sg:1,g:0,b:0,xs:2.3,xsr:-2.3,ga:1,si:4,tk:3,pa:17,ho:0 ,epc:0,epoc:4.7,ep:1.7,ebu:1.9},
        { name:'Mitch McGovern', rating:4.6, tog:78, k:6,hb:3,d:9,de:77.8,mg:87,i50:1,cp:4,gb:2,m:4,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:2,pa:8,ho:0 ,epc:0,epoc:4.5,ep:4.6,ebu:-0.1},
        { name:'Talor Byrne', rating:3.1, tog:59, k:6,hb:1,d:7,de:57.1,mg:175,i50:1,cp:2,gb:0,m:3,im:0,cm:0,sg:4,g:2,b:2,xs:14.0,xsr:0,ga:0,si:4,tk:3,pa:12,ho:0 ,epc:0,epoc:3.9,ep:2.4,ebu:0.7},
        { name:'Jack Ison', rating:1.0, tog:67, k:5,hb:2,d:7,de:71.4,mg:76,i50:1,cp:2,gb:2,m:3,im:0,cm:0,sg:1,g:0,b:1,xs:3.4,xsr:-2.4,ga:0,si:2,tk:1,pa:12,ho:0 ,epc:1.1,epoc:-2.2,ep:1.3,ebu:-1.8},
      ]},
      R15: { opponent: 'GWS', venue: 'Engie Stadium', players: [
        { name:'Patrick Cripps', rating:18.7, tog:81, k:14,hb:19,d:33,de:66.7,mg:451,i50:6,cp:16,gb:14,m:2,im:0,cm:0,sg:1,g:0,b:0,xs:2.5,xsr:-2.5,ga:1,si:8,tk:3,pa:14,ho:0,epc:9.0,epoc:4.6,ep:8.2,ebu:7.3},
        { name:'George Hewett', rating:18.1, tog:76, k:16,hb:14,d:30,de:93.3,mg:386,i50:5,cp:8,gb:3,m:9,im:1,cm:1,sg:2,g:1,b:1,xs:7.2,xsr:-0.2,ga:0,si:11,tk:4,pa:15,ho:0,epc:6.8,epoc:6.1,ep:6.9,ebu:5.8},
        { name:'Sam Walsh', rating:15.1, tog:81, k:11,hb:23,d:34,de:79.4,mg:270,i50:2,cp:9,gb:9,m:6,im:0,cm:0,sg:2,g:1,b:1,xs:5.5,xsr:1.5,ga:0,si:9,tk:2,pa:14,ho:0,epc:5.4,epoc:4.3,ep:4.7,ebu:5.7},
        { name:'Jagga Smith', rating:14.0, tog:72, k:11,hb:15,d:26,de:80.8,mg:310,i50:6,cp:12,gb:7,m:1,im:1,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:5,tk:1,pa:14,ho:0,epc:6.3,epoc:3.8,ep:7.2,ebu:2.8},
        { name:'Matthew Cottrell', rating:13.6, tog:83, k:11,hb:5,d:16,de:75.0,mg:356,i50:4,cp:4,gb:3,m:0,im:0,cm:0,sg:3,g:2,b:1,xs:7.1,xsr:5.9,ga:0,si:6,tk:3,pa:11,ho:0,epc:0.0,epoc:11.1,ep:3.3,ebu:7.7},
        { name:'Adam Cerra', rating:12.0, tog:74, k:11,hb:7,d:18,de:61.1,mg:326,i50:3,cp:9,gb:7,m:4,im:3,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:2,tk:2,pa:18,ho:0,epc:0.0,epoc:10.0,ep:9.5,ebu:0.5},
        { name:'Francis Evans', rating:11.6, tog:75, k:5,hb:2,d:7,de:85.7,mg:154,i50:0,cp:4,gb:4,m:1,im:0,cm:0,sg:3,g:3,b:0,xs:8.0,xsr:10.0,ga:0,si:6,tk:0,pa:16,ho:0,epc:0.0,epoc:10.5,ep:3.5,ebu:10.8},
        { name:'Will Hayward', rating:11.5, tog:78, k:9,hb:8,d:17,de:64.7,mg:317,i50:6,cp:6,gb:4,m:8,im:0,cm:2,sg:3,g:2,b:0,xs:10.5,xsr:1.5,ga:0,si:4,tk:0,pa:6,ho:0,epc:0.4,epoc:8.6,ep:6.8,ebu:2.9},
        { name:'Nic Newman', rating:10.9, tog:82, k:20,hb:5,d:25,de:84.0,mg:579,i50:3,cp:4,gb:3,m:12,im:2,cm:1,sg:1,g:0,b:1,xs:2.3,xsr:-1.3,ga:1,si:4,tk:1,pa:11,ho:0,epc:0.0,epoc:7.2,ep:4.3,ebu:3.5},
        { name:'Mitch McGovern', rating:10.0, tog:78, k:9,hb:2,d:11,de:72.7,mg:113,i50:2,cp:5,gb:2,m:5,im:1,cm:2,sg:2,g:0,b:0,xs:4.6,xsr:-4.6,ga:1,si:3,tk:3,pa:16,ho:0,epc:0.0,epoc:7.2,ep:6.3,ebu:3.0},
        { name:'Nick Haynes', rating:9.3, tog:87, k:12,hb:6,d:18,de:83.3,mg:315,i50:0,cp:5,gb:2,m:4,im:2,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:2,tk:2,pa:6,ho:0,epc:0.8,epoc:8.3,ep:5.7,ebu:2.7},
        { name:'Harry McKay', rating:9.1, tog:84, k:12,hb:3,d:15,de:86.7,mg:339,i50:3,cp:8,gb:0,m:7,im:1,cm:1,sg:2,g:1,b:1,xs:8.1,xsr:-1.1,ga:0,si:2,tk:1,pa:11,ho:1,epc:1.4,epoc:5.9,ep:6.5,ebu:0.1},
        { name:'Marc Pittonet', rating:8.5, tog:71, k:2,hb:11,d:13,de:84.6,mg:33,i50:1,cp:6,gb:5,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:1,si:5,tk:5,pa:9,ho:21,epc:0.1,epoc:5.5,ep:3.4,ebu:4.0},
        { name:'Lachlan Cowan', rating:8.3, tog:77, k:14,hb:6,d:20,de:75.0,mg:466,i50:2,cp:4,gb:4,m:6,im:2,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:3,tk:1,pa:6,ho:0,epc:0.1,epoc:6.7,ep:4.5,ebu:0.7},
        { name:'Blake Acres', rating:7.3, tog:86, k:13,hb:12,d:25,de:68.0,mg:428,i50:5,cp:6,gb:4,m:8,im:0,cm:0,sg:1,g:0,b:0,xs:2.1,xsr:-2.1,ga:1,si:7,tk:3,pa:20,ho:0,epc:-0.4,epoc:7.3,ep:3.4,ebu:2.8},
        { name:'Ben Ainsworth', rating:6.5, tog:76, k:9,hb:7,d:16,de:75.0,mg:317,i50:4,cp:4,gb:4,m:5,im:0,cm:0,sg:3,g:1,b:2,xs:7.9,xsr:0.1,ga:2,si:8,tk:0,pa:6,ho:0,epc:1.1,epoc:2.9,ep:2.8,ebu:2.6},
        { name:'Harry Dean', rating:6.0, tog:87, k:7,hb:3,d:10,de:70.0,mg:78,i50:0,cp:4,gb:2,m:4,im:2,cm:2,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:1,tk:0,pa:7,ho:0,epc:0.7,epoc:5.3,ep:4.7,ebu:-1.9},
        { name:'Wade Derksen', rating:5.8, tog:81, k:10,hb:8,d:18,de:66.7,mg:131,i50:0,cp:7,gb:5,m:5,im:2,cm:1,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:2,tk:2,pa:6,ho:0,epc:0.0,epoc:4.1,ep:4.9,ebu:-2.6},
        { name:'Brodie Kemp', rating:5.1, tog:88, k:9,hb:2,d:11,de:45.5,mg:249,i50:2,cp:4,gb:2,m:6,im:0,cm:1,sg:6,g:1,b:5,xs:18.8,xsr:-7.8,ga:0,si:8,tk:4,pa:15,ho:0,epc:0.0,epoc:2.1,ep:5.6,ebu:-4.4},
        { name:'Oliver Florent', rating:4.4, tog:80, k:12,hb:7,d:19,de:73.7,mg:376,i50:3,cp:4,gb:4,m:3,im:1,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:4,tk:0,pa:13,ho:0,epc:2.0,epoc:0.9,ep:3.3,ebu:0.2},
        { name:'Billy Wilson', rating:4.3, tog:75, k:7,hb:8,d:15,de:80.0,mg:217,i50:0,cp:3,gb:2,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:2,tk:2,pa:12,ho:0,epc:2.3,epoc:0.2,ep:1.5,ebu:0.9},
        { name:'Talor Byrne', rating:0.3, tog:61, k:3,hb:2,d:5,de:40.0,mg:124,i50:2,cp:3,gb:2,m:1,im:0,cm:0,sg:1,g:0,b:1,xs:3.0,xsr:-2.0,ga:0,si:2,tk:2,pa:17,ho:0,epc:0.0,epoc:0.2,ep:2.4,ebu:-3.0},
        { name:'Jack Ison', rating:-0.2, tog:64, k:4,hb:2,d:6,de:50.0,mg:162,i50:2,cp:1,gb:1,m:5,im:0,cm:0,sg:1,g:0,b:1,xs:2.0,xsr:-1.0,ga:0,si:2,tk:4,pa:18,ho:0,epc:0.0,epoc:-2.4,ep:0.8,ebu:-2.8},
      ]},
      R16: { opponent: 'West Coast', venue: 'Marvel', players: [
        { name:'Sam Walsh', rating:18.0, tog:76, k:10,hb:23,d:33,de:90.9,mg:175,i50:3,cp:9,gb:7,m:4,im:1,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:9,tk:4,pa:13,ho:0,epc:6.3,epoc:7.4,ep:8.2,ebu:5.5},
        { name:'George Hewett', rating:17.9, tog:73, k:11,hb:15,d:26,de:88.5,mg:201,i50:2,cp:6,gb:5,m:4,im:0,cm:0,sg:3,g:2,b:1,xs:8.5,xsr:4.5,ga:0,si:10,tk:1,pa:5,ho:0,epc:4.5,epoc:11.7,ep:5.5,ebu:11.6},
        { name:'Jagga Smith', rating:17.6, tog:75, k:8,hb:15,d:23,de:82.6,mg:151,i50:0,cp:15,gb:12,m:3,im:0,cm:0,sg:2,g:1,b:1,xs:7.1,xsr:-0.1,ga:0,si:6,tk:3,pa:8,ho:0,epc:3.7,epoc:9.3,ep:8.5,ebu:5.4},
        { name:'Marc Pittonet', rating:17.3, tog:72, k:7,hb:9,d:16,de:68.8,mg:176,i50:1,cp:14,gb:3,m:1,im:0,cm:1,sg:2,g:0,b:0,xs:5.5,xsr:-5.5,ga:0,si:7,tk:2,pa:5,ho:18,epc:13.1,epoc:2.5,ep:9.0,ebu:6.0},
        { name:'Will Hayward', rating:15.1, tog:80, k:12,hb:6,d:18,de:88.9,mg:296,i50:4,cp:8,gb:7,m:6,im:1,cm:1,sg:2,g:1,b:1,xs:5.2,xsr:1.8,ga:0,si:6,tk:4,pa:9,ho:0,epc:0.4,epoc:11.3,ep:6.8,ebu:4.7},
        { name:'Francis Evans', rating:14.8, tog:75, k:9,hb:8,d:17,de:70.6,mg:273,i50:6,cp:7,gb:4,m:5,im:0,cm:3,sg:4,g:2,b:2,xs:14.8,xsr:-0.8,ga:0,si:7,tk:2,pa:16,ho:0,epc:1.5,epoc:6.7,ep:8.3,ebu:0.7},
        { name:'Talor Byrne', rating:14.7, tog:70, k:8,hb:3,d:11,de:90.9,mg:205,i50:1,cp:3,gb:1,m:6,im:0,cm:0,sg:4,g:3,b:0,xs:9.8,xsr:8.2,ga:1,si:7,tk:5,pa:13,ho:0,epc:0.1,epoc:13.2,ep:3.2,ebu:12.9},
        { name:'Patrick Cripps', rating:12.7, tog:80, k:12,hb:19,d:31,de:67.7,mg:331,i50:1,cp:16,gb:7,m:4,im:0,cm:2,sg:3,g:1,b:2,xs:8.0,xsr:0.0,ga:0,si:9,tk:6,pa:21,ho:1,epc:6.3,epoc:0.6,ep:8.8,ebu:0.7},
        { name:'Lachlan Cowan', rating:12.1, tog:85, k:17,hb:2,d:19,de:68.4,mg:460,i50:2,cp:5,gb:2,m:9,im:3,cm:1,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:1,si:6,tk:1,pa:11,ho:0,epc:1.1,epoc:6.9,ep:5.7,ebu:0.9},
        { name:'Harry McKay', rating:11.5, tog:73, k:11,hb:8,d:19,de:73.7,mg:266,i50:3,cp:10,gb:3,m:6,im:0,cm:1,sg:4,g:3,b:1,xs:16.6,xsr:2.4,ga:1,si:5,tk:1,pa:8,ho:3,epc:1.2,epoc:10.2,ep:8.3,ebu:5.5},
        { name:'Nick Haynes', rating:10.6, tog:81, k:13,hb:10,d:23,de:87.0,mg:349,i50:2,cp:2,gb:0,m:8,im:2,cm:1,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:7,tk:3,pa:7,ho:0,epc:0.0,epoc:8.6,ep:5.1,ebu:2.0},
        { name:'Oliver Florent', rating:9.8, tog:81, k:11,hb:8,d:19,de:68.4,mg:438,i50:3,cp:4,gb:4,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:5,tk:3,pa:11,ho:0,epc:0.0,epoc:6.3,ep:3.1,ebu:2.8},
        { name:'Ben Ainsworth', rating:9.4, tog:80, k:14,hb:14,d:28,de:78.6,mg:420,i50:8,cp:7,gb:6,m:9,im:0,cm:0,sg:2,g:1,b:1,xs:5.7,xsr:1.3,ga:3,si:11,tk:2,pa:17,ho:0,epc:4.2,epoc:1.0,ep:3.1,ebu:2.1},
        { name:'Nic Newman', rating:7.9, tog:81, k:19,hb:3,d:22,de:68.2,mg:423,i50:3,cp:3,gb:1,m:8,im:0,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:6,tk:4,pa:14,ho:0,epc:0.0,epoc:3.7,ep:2.9,ebu:0.6},
        { name:'Matthew Cottrell', rating:7.2, tog:84, k:7,hb:6,d:13,de:53.8,mg:171,i50:2,cp:6,gb:4,m:0,im:0,cm:0,sg:2,g:1,b:0,xs:7.7,xsr:-1.7,ga:1,si:6,tk:2,pa:10,ho:0,epc:0.0,epoc:7.0,ep:5.6,ebu:1.5},
        { name:'Jack Ison', rating:7.0, tog:73, k:8,hb:5,d:13,de:69.2,mg:254,i50:5,cp:5,gb:3,m:6,im:0,cm:1,sg:1,g:0,b:1,xs:4.5,xsr:-3.5,ga:0,si:3,tk:2,pa:6,ho:0,epc:0.0,epoc:5.7,ep:6.4,ebu:-0.8},
        { name:'Mitch McGovern', rating:6.9, tog:75, k:7,hb:4,d:11,de:54.5,mg:198,i50:1,cp:2,gb:1,m:5,im:0,cm:1,sg:3,g:2,b:1,xs:11.6,xsr:1.4,ga:0,si:6,tk:1,pa:5,ho:0,epc:0.0,epoc:6.5,ep:5.9,ebu:0.3},
        { name:'Harry Dean', rating:6.7, tog:89, k:11,hb:2,d:13,de:100.0,mg:131,i50:1,cp:3,gb:1,m:9,im:3,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:1,si:5,tk:4,pa:13,ho:0,epc:1.1,epoc:6.1,ep:5.6,ebu:1.0},
        { name:'Adam Cerra', rating:6.6, tog:67, k:12,hb:6,d:18,de:72.2,mg:445,i50:3,cp:4,gb:2,m:6,im:0,cm:1,sg:1,g:0,b:1,xs:2.7,xsr:-1.7,ga:0,si:7,tk:5,pa:15,ho:0,epc:0.4,epoc:3.1,ep:3.2,ebu:0.2},
        { name:'Wade Derksen', rating:6.2, tog:77, k:8,hb:3,d:11,de:81.8,mg:110,i50:0,cp:3,gb:2,m:6,im:2,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:2,tk:0,pa:2,ho:0,epc:0.0,epoc:5.9,ep:3.6,ebu:-0.1},
        { name:'Brodie Kemp', rating:4.3, tog:87, k:7,hb:8,d:15,de:73.3,mg:106,i50:4,cp:4,gb:3,m:7,im:0,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:3,si:6,tk:3,pa:6,ho:0,epc:-2.5,epoc:3.8,ep:4.5,ebu:-2.4},
        { name:'Billy Wilson', rating:4.2, tog:79, k:16,hb:9,d:25,de:80.0,mg:478,i50:3,cp:4,gb:3,m:12,im:0,cm:0,sg:1,g:0,b:0,xs:2.4,xsr:-2.4,ga:0,si:6,tk:1,pa:9,ho:0,epc:-0.1,epoc:2.4,ep:2.6,ebu:-0.1},
        { name:'Blake Acres', rating:2.1, tog:87, k:13,hb:8,d:21,de:71.4,mg:298,i50:3,cp:2,gb:1,m:7,im:2,cm:0,sg:1,g:0,b:1,xs:3.2,xsr:-2.2,ga:1,si:7,tk:2,pa:14,ho:0,epc:-0.3,epoc:1.2,ep:2.7,ebu:-1.1},
      ]},
      R17: { opponent: 'Richmond', venue: 'MCG', players: [
        { name:'George Hewett', rating:20.2, tog:79, k:10,hb:16,d:26,de:80.8,mg:235,i50:3,cp:10,gb:8,m:4,im:0,cm:0,sg:2,g:2,b:0,xs:6.6,xsr:5.4,ga:0,si:5,tk:9,pa:20,ho:0,epc:5.3,epoc:9.6,ep:6.3,ebu:11.1},
        { name:'Francis Evans', rating:14.1, tog:77, k:13,hb:6,d:19,de:68.4,mg:363,i50:5,cp:9,gb:6,m:4,im:0,cm:0,sg:3,g:1,b:0,xs:7.6,xsr:-1.6,ga:0,si:6,tk:6,pa:13,ho:0,epc:0.0,epoc:15.3,ep:9.7,ebu:3.6},
        { name:'Patrick Cripps', rating:13.0, tog:82, k:8,hb:17,d:25,de:48.0,mg:271,i50:2,cp:15,gb:8,m:4,im:1,cm:0,sg:4,g:1,b:2,xs:12.2,xsr:-4.2,ga:0,si:7,tk:3,pa:12,ho:0,epc:2.8,epoc:4.5,ep:9.6,ebu:0.1},
        { name:'Wade Derksen', rating:12.0, tog:90, k:9,hb:2,d:11,de:100.0,mg:68,i50:0,cp:6,gb:4,m:4,im:2,cm:1,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:4,tk:1,pa:4,ho:0,epc:0.0,epoc:13.1,ep:6.7,ebu:4.1},
        { name:'Adam Cerra', rating:11.6, tog:81, k:16,hb:5,d:21,de:66.7,mg:473,i50:1,cp:5,gb:5,m:7,im:0,cm:0,sg:2,g:1,b:1,xs:5.9,xsr:1.1,ga:0,si:6,tk:2,pa:17,ho:0,epc:2.4,epoc:8.3,ep:2.7,ebu:6.1},
        { name:'Oliver Florent', rating:11.6, tog:84, k:17,hb:4,d:21,de:66.7,mg:467,i50:3,cp:7,gb:5,m:3,im:1,cm:0,sg:1,g:0,b:1,xs:3.2,xsr:-2.2,ga:0,si:2,tk:2,pa:7,ho:0,epc:1.1,epoc:7.3,ep:5.1,ebu:4.6},
        { name:'Jagga Smith', rating:10.4, tog:75, k:9,hb:20,d:29,de:69.0,mg:202,i50:3,cp:13,gb:9,m:3,im:0,cm:0,sg:2,g:0,b:1,xs:6.5,xsr:-5.5,ga:0,si:9,tk:5,pa:11,ho:0,epc:0.3,epoc:5.5,ep:8.6,ebu:-3.3},
        { name:'Mitch McGovern', rating:8.6, tog:82, k:9,hb:4,d:13,de:84.6,mg:362,i50:2,cp:2,gb:1,m:6,im:1,cm:1,sg:2,g:1,b:0,xs:7.4,xsr:-1.4,ga:0,si:3,tk:3,pa:11,ho:0,epc:0.0,epoc:7.2,ep:4.5,ebu:2.6},
        { name:'Nic Newman', rating:8.2, tog:94, k:19,hb:3,d:22,de:77.3,mg:493,i50:4,cp:3,gb:3,m:7,im:2,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:5,tk:1,pa:15,ho:0,epc:0.0,epoc:5.0,ep:3.3,ebu:2.8},
        { name:'Billy Wilson', rating:7.6, tog:63, k:10,hb:7,d:17,de:64.7,mg:336,i50:2,cp:7,gb:4,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:4,tk:2,pa:10,ho:0,epc:0.0,epoc:6.7,ep:5.9,ebu:-0.3},
        { name:'Harry McKay', rating:7.3, tog:86, k:4,hb:5,d:9,de:77.8,mg:152,i50:0,cp:7,gb:2,m:4,im:0,cm:1,sg:1,g:1,b:0,xs:3.5,xsr:2.5,ga:0,si:3,tk:2,pa:5,ho:3,epc:0.8,epoc:6.3,ep:4.2,ebu:3.2},
        { name:'Oliver Hollands', rating:6.7, tog:93, k:9,hb:4,d:13,de:84.6,mg:104,i50:1,cp:4,gb:3,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:4,tk:4,pa:22,ho:0,epc:1.1,epoc:3.8,ep:3.3,ebu:1.6},
        { name:'Talor Byrne', rating:6.5, tog:57, k:6,hb:6,d:12,de:83.3,mg:86,i50:1,cp:6,gb:5,m:4,im:0,cm:0,sg:1,g:0,b:1,xs:3.8,xsr:-2.8,ga:1,si:5,tk:1,pa:8,ho:0,epc:0.0,epoc:5.7,ep:4.6,ebu:1.1},
        { name:'Nick Haynes', rating:6.3, tog:86, k:15,hb:2,d:17,de:70.6,mg:467,i50:3,cp:4,gb:3,m:10,im:3,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:2,si:4,tk:2,pa:9,ho:0,epc:0.0,epoc:3.1,ep:5.9,ebu:-2.5},
        { name:'Lachlan Cowan', rating:5.5, tog:86, k:8,hb:6,d:14,de:85.7,mg:298,i50:2,cp:3,gb:3,m:4,im:1,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:3,tk:0,pa:9,ho:0,epc:0.0,epoc:4.4,ep:2.7,ebu:1.8},
        { name:'Marc Pittonet', rating:5.2, tog:82, k:6,hb:6,d:12,de:41.7,mg:89,i50:1,cp:10,gb:3,m:3,im:0,cm:2,sg:2,g:0,b:2,xs:5.3,xsr:-3.3,ga:1,si:5,tk:3,pa:7,ho:36,epc:2.4,epoc:-1.0,ep:7.3,ebu:-6.0},
        { name:'Matthew Cottrell', rating:4.6, tog:71, k:9,hb:3,d:12,de:75.0,mg:135,i50:3,cp:2,gb:2,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:2,si:5,tk:0,pa:5,ho:0,epc:0.0,epoc:2.3,ep:1.4,ebu:0.9},
        { name:'Ben Ainsworth', rating:4.1, tog:76, k:13,hb:3,d:16,de:50.0,mg:367,i50:4,cp:5,gb:4,m:3,im:0,cm:0,sg:3,g:1,b:0,xs:10.9,xsr:-4.9,ga:0,si:4,tk:0,pa:9,ho:0,epc:1.2,epoc:2.0,ep:3.9,ebu:-0.8},
        { name:'Lewis Young', rating:3.6, tog:42, k:1,hb:3,d:4,de:50.0,mg:0,i50:0,cp:1,gb:1,m:2,im:1,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:1,tk:1,pa:1,ho:0,epc:0.0,epoc:3.6,ep:2.1,ebu:-1.3},
        { name:'Jack Ison', rating:3.4, tog:63, k:7,hb:5,d:12,de:66.7,mg:165,i50:2,cp:6,gb:4,m:2,im:0,cm:0,sg:1,g:0,b:1,xs:4.1,xsr:-3.1,ga:1,si:3,tk:3,pa:11,ho:0,epc:1.4,epoc:1.4,ep:4.8,ebu:-0.8},
        { name:'Sam Walsh', rating:3.0, tog:75, k:9,hb:13,d:22,de:72.7,mg:166,i50:2,cp:7,gb:6,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0.0,xsr:0.0,ga:0,si:6,tk:3,pa:23,ho:0,epc:-1.8,epoc:0.9,ep:4.8,ebu:-2.0},
        { name:'Brodie Kemp', rating:2.7, tog:94, k:8,hb:2,d:10,de:60.0,mg:206,i50:3,cp:3,gb:1,m:6,im:0,cm:2,sg:3,g:2,b:0,xs:8.6,xsr:3.4,ga:1,si:5,tk:1,pa:10,ho:0,epc:0.0,epoc:0.4,ep:4.4,ebu:2.1},
        { name:'Will Hayward', rating:2.2, tog:81, k:7,hb:8,d:15,de:66.7,mg:182,i50:2,cp:2,gb:1,m:5,im:0,cm:1,sg:1,g:0,b:0,xs:1.9,xsr:-1.9,ga:0,si:2,tk:3,pa:9,ho:0,epc:0.0,epoc:1.6,ep:2.0,ebu:-0.3},
      ]},
      R18: { opponent: 'Hawthorn', venue: 'MCG', players: [
        { name:'Patrick Cripps', rating:13.1, tog:76, k:10,hb:11,d:21,de:42.9,mg:293,i50:1,cp:17,gb:14,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:9,pa:29,ho:0,epc:2.9,epoc:5,ep:9.5,ebu:0.3},
        { name:'Jagga Smith', rating:11.8, tog:76, k:8,hb:12,d:20,de:85,mg:99,i50:2,cp:8,gb:8,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:2,tk:6,pa:25,ho:0,epc:3.2,epoc:3.8,ep:5.3,ebu:2.1},
        { name:'Adam Cerra', rating:11.5, tog:81, k:15,hb:12,d:27,de:51.9,mg:424,i50:5,cp:9,gb:9,m:1,im:0,cm:0,sg:2,g:1,b:1,xs:4.9,xsr:2.1,ga:0,si:2,tk:14,pa:34,ho:0,epc:6.3,epoc:5.8,ep:6.2,ebu:6.3},
        { name:'Sam Walsh', rating:11, tog:81, k:21,hb:14,d:35,de:54.3,mg:427,i50:3,cp:18,gb:13,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:2,tk:4,pa:23,ho:0,epc:5.8,epoc:2.5,ep:12,ebu:-4.2},
        { name:'Will Hayward', rating:10.3, tog:84, k:6,hb:12,d:18,de:66.7,mg:250,i50:1,cp:10,gb:9,m:1,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:2,si:3,tk:2,pa:14,ho:0,epc:-0.9,epoc:6.5,ep:8.6,ebu:-0.2},
        { name:'Talor Byrne', rating:9.7, tog:78, k:5,hb:3,d:8,de:62.5,mg:105,i50:1,cp:7,gb:4,m:3,im:0,cm:1,sg:2,g:1,b:0,xs:7.3,xsr:-1.3,ga:0,si:1,tk:5,pa:22,ho:0,epc:1.4,epoc:6.8,ep:6.5,ebu:0.2},
        { name:'Francis Evans', rating:9.5, tog:85, k:12,hb:7,d:19,de:68.4,mg:281,i50:3,cp:10,gb:5,m:2,im:1,cm:0,sg:2,g:0,b:0,xs:4.5,xsr:-4.5,ga:1,si:2,tk:7,pa:21,ho:0,epc:-0.4,epoc:7.1,ep:8.3,ebu:-0.3},
        { name:'Billy Wilson', rating:9.4, tog:80, k:10,hb:6,d:16,de:75,mg:323,i50:2,cp:5,gb:5,m:2,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:6,pa:23,ho:0,epc:1.6,epoc:2.9,ep:3.7,ebu:0.9},
        { name:'Nick Haynes', rating:9.4, tog:95, k:10,hb:3,d:13,de:69.2,mg:273,i50:1,cp:4,gb:3,m:3,im:3,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:4,ho:0,epc:0,epoc:11.2,ep:6.1,ebu:1.8},
        { name:'Flynn Riley', rating:8.4, tog:62, k:4,hb:2,d:6,de:83.3,mg:147,i50:0,cp:7,gb:4,m:1,im:1,cm:0,sg:1,g:1,b:0,xs:2.2,xsr:3.8,ga:0,si:1,tk:5,pa:8,ho:17,epc:7.5,epoc:2.8,ep:5.5,ebu:5.1},
        { name:'Jack Ison', rating:7.6, tog:66, k:10,hb:4,d:14,de:50,mg:178,i50:2,cp:9,gb:8,m:1,im:0,cm:0,sg:1,g:0,b:1,xs:3.3,xsr:-2.3,ga:0,si:2,tk:0,pa:9,ho:0,epc:0.7,epoc:4.8,ep:6.1,ebu:-0.7},
        { name:'Nic Newman', rating:7.6, tog:91, k:20,hb:7,d:27,de:77.8,mg:517,i50:3,cp:4,gb:3,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:6,pa:18,ho:0,epc:0,epoc:4.9,ep:3.6,ebu:3.1},
        { name:'Mitch McGovern', rating:6.6, tog:79, k:10,hb:2,d:12,de:50,mg:251,i50:4,cp:4,gb:0,m:7,im:0,cm:2,sg:3,g:2,b:0,xs:14.1,xsr:-2.1,ga:0,si:2,tk:0,pa:6,ho:0,epc:0,epoc:5.4,ep:7.1,ebu:-1.7},
        { name:'Oliver Florent', rating:6.2, tog:80, k:11,hb:5,d:16,de:62.5,mg:359,i50:3,cp:3,gb:3,m:4,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:2,pa:12,ho:0,epc:0.3,epoc:3.6,ep:4.8,ebu:-0.9},
        { name:'Ben Ainsworth', rating:5.7, tog:86, k:9,hb:2,d:11,de:54.5,mg:248,i50:2,cp:2,gb:2,m:6,im:0,cm:0,sg:1,g:1,b:0,xs:2.6,xsr:3.4,ga:0,si:2,tk:3,pa:20,ho:0,epc:0.3,epoc:1.9,ep:1.5,ebu:0.7},
        { name:'Lachlan Cowan', rating:5.3, tog:81, k:9,hb:4,d:13,de:53.8,mg:240,i50:4,cp:2,gb:2,m:2,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:4,pa:13,ho:0,epc:1.7,epoc:0.6,ep:2.5,ebu:-1.1},
        { name:'Matthew Cottrell', rating:4.8, tog:80, k:13,hb:6,d:19,de:42.1,mg:150,i50:3,cp:10,gb:7,m:3,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:8,pa:24,ho:0,epc:-1.1,epoc:1.3,ep:8.3,ebu:-7.6},
        { name:'Harry McKay', rating:3.8, tog:77, k:5,hb:6,d:11,de:54.5,mg:93,i50:1,cp:4,gb:0,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:3,pa:5,ho:5,epc:1.4,epoc:-0.5,ep:2.2,ebu:-2.3},
        { name:'Brodie Kemp', rating:3.6, tog:92, k:2,hb:4,d:6,de:83.3,mg:29,i50:1,cp:3,gb:2,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:3,pa:12,ho:0,epc:0,epoc:1,ep:2.7,ebu:0.4},
        { name:'Harry Dean', rating:3.3, tog:85, k:6,hb:4,d:10,de:60,mg:152,i50:0,cp:5,gb:3,m:3,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:3,pa:12,ho:0,epc:1,epoc:3.7,ep:5.5,ebu:-2.2},
        { name:'Wade Derksen', rating:2.9, tog:83, k:10,hb:3,d:13,de:46.2,mg:213,i50:1,cp:5,gb:4,m:4,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:7,ho:0,epc:0,epoc:2.7,ep:5.7,ebu:-2.2},
        { name:'Oliver Hollands', rating:1.9, tog:86, k:6,hb:1,d:7,de:42.9,mg:182,i50:2,cp:2,gb:1,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:6,pa:17,ho:0,epc:0.1,epoc:1.6,ep:0.5,ebu:-0.5},
        { name:'George Hewett', rating:1.8, tog:15, k:4,hb:5,d:9,de:33.3,mg:72,i50:0,cp:5,gb:5,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:2,pa:5,ho:0,epc:0,epoc:0.9,ep:2.7,ebu:-1.1},
      ]},
      R19: { opponent: 'Collingwood', venue: 'MCG', players: [
        { name:'Jagga Smith', rating:16.2, tog:81, k:14,hb:15,d:29,de:75.9,mg:382,i50:6,cp:12,gb:9,m:3,im:0,cm:0,sg:1,g:1,b:0,xs:3.5,xsr:2.5,ga:0,si:5,tk:2,pa:7,ho:0,epc:9.6,epoc:4.5,ep:5.2,ebu:9.9},
        { name:'Sam Walsh', rating:15.3, tog:79, k:13,hb:12,d:25,de:64,mg:318,i50:3,cp:14,gb:12,m:6,im:1,cm:0,sg:1,g:1,b:0,xs:4,xsr:2,ga:0,si:5,tk:5,pa:17,ho:0,epc:7.2,epoc:3.1,ep:9.3,ebu:1.8},
        { name:'Patrick Cripps', rating:15.3, tog:85, k:15,hb:15,d:30,de:63.3,mg:440,i50:3,cp:12,gb:6,m:6,im:0,cm:1,sg:4,g:2,b:0,xs:11.3,xsr:0.7,ga:0,si:7,tk:6,pa:23,ho:0,epc:10.7,epoc:1.4,ep:8.1,ebu:4.6},
        { name:'Liam Reidy', rating:12.6, tog:81, k:10,hb:6,d:16,de:62.5,mg:282,i50:4,cp:12,gb:5,m:0,im:0,cm:0,sg:1,g:0,b:0,xs:2.4,xsr:-2.4,ga:0,si:2,tk:6,pa:11,ho:18,epc:6.1,epoc:3.8,ep:8.4,ebu:1.7},
        { name:'Mitch McGovern', rating:11.9, tog:77, k:6,hb:5,d:11,de:90.9,mg:71,i50:0,cp:5,gb:5,m:6,im:0,cm:0,sg:3,g:2,b:0,xs:9,xsr:3,ga:0,si:6,tk:2,pa:12,ho:0,epc:4.2,epoc:5.9,ep:4.2,ebu:6},
        { name:'Billy Wilson', rating:11.8, tog:84, k:14,hb:7,d:21,de:85.7,mg:404,i50:2,cp:5,gb:3,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:6,tk:1,pa:7,ho:0,epc:-1,epoc:12.6,ep:7.2,ebu:5.9},
        { name:'Lachlan Cowan', rating:10.3, tog:86, k:11,hb:6,d:17,de:76.5,mg:285,i50:2,cp:2,gb:2,m:4,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:2,pa:11,ho:0,epc:0.6,epoc:7.2,ep:3.5,ebu:2.6},
        { name:'Cooper Lord', rating:10, tog:80, k:11,hb:7,d:18,de:77.8,mg:338,i50:3,cp:4,gb:2,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:3,tk:2,pa:11,ho:0,epc:-0.8,epoc:9.1,ep:2.5,ebu:5.1},
        { name:'Oliver Florent', rating:9.5, tog:84, k:14,hb:10,d:24,de:79.2,mg:479,i50:4,cp:4,gb:4,m:5,im:1,cm:0,sg:1,g:0,b:1,xs:2.5,xsr:-1.5,ga:0,si:5,tk:1,pa:7,ho:0,epc:1.8,epoc:5,ep:2.9,ebu:5.9},
        { name:'Wade Derksen', rating:8.6, tog:83, k:5,hb:4,d:9,de:77.8,mg:138,i50:0,cp:2,gb:2,m:4,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:6,ho:0,epc:0,epoc:8.3,ep:3.2,ebu:2},
        { name:'Harry Dean', rating:8.5, tog:80, k:7,hb:8,d:15,de:66.7,mg:123,i50:1,cp:7,gb:6,m:5,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:6,ho:0,epc:0,epoc:6.7,ep:7.1,ebu:-1.8},
        { name:'Nic Newman', rating:8.2, tog:85, k:14,hb:6,d:20,de:75,mg:385,i50:3,cp:1,gb:1,m:9,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:4,tk:4,pa:15,ho:0,epc:0.9,epoc:4.1,ep:0.9,ebu:5.2},
        { name:'Nick Haynes', rating:7.8, tog:91, k:12,hb:3,d:15,de:86.7,mg:281,i50:1,cp:2,gb:2,m:10,im:5,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:0,pa:7,ho:0,epc:0,epoc:7.5,ep:5,ebu:1.2},
        { name:'George Hewett', rating:7.1, tog:81, k:12,hb:13,d:25,de:60,mg:246,i50:2,cp:12,gb:6,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:1,pa:12,ho:0,epc:3.6,epoc:1.4,ep:6.4,ebu:0},
        { name:'Matthew Cottrell', rating:6.1, tog:84, k:10,hb:5,d:15,de:66.7,mg:223,i50:3,cp:4,gb:4,m:7,im:0,cm:0,sg:2,g:1,b:1,xs:7.6,xsr:-0.6,ga:0,si:5,tk:3,pa:17,ho:0,epc:1.9,epoc:1.8,ep:3.1,ebu:0.8},
        { name:'Francis Evans', rating:6.1, tog:81, k:8,hb:5,d:13,de:84.6,mg:163,i50:1,cp:3,gb:3,m:6,im:1,cm:0,sg:1,g:0,b:1,xs:2.4,xsr:-1.4,ga:1,si:4,tk:2,pa:11,ho:0,epc:-0.4,epoc:3.8,ep:4.7,ebu:0.1},
        { name:'Talor Byrne', rating:5.3, tog:80, k:10,hb:4,d:14,de:64.3,mg:200,i50:3,cp:5,gb:4,m:4,im:0,cm:0,sg:1,g:0,b:1,xs:2,xsr:-1,ga:1,si:3,tk:4,pa:10,ho:0,epc:-0.4,epoc:3.9,ep:4.4,ebu:0.3},
        { name:'Ben Ainsworth', rating:4.7, tog:84, k:13,hb:5,d:18,de:55.6,mg:401,i50:4,cp:3,gb:3,m:8,im:0,cm:0,sg:3,g:2,b:1,xs:10.6,xsr:2.4,ga:0,si:4,tk:0,pa:14,ho:0,epc:0,epoc:1.8,ep:2.5,ebu:0.5},
        { name:'Brodie Kemp', rating:3.1, tog:93, k:9,hb:4,d:13,de:76.9,mg:163,i50:1,cp:2,gb:2,m:8,im:1,cm:0,sg:4,g:1,b:2,xs:13.4,xsr:-5.4,ga:0,si:4,tk:1,pa:8,ho:0,epc:0,epoc:3.9,ep:3.9,ebu:-0.2},
        { name:'Adam Cerra', rating:1.8, tog:36, k:3,hb:3,d:6,de:83.3,mg:107,i50:1,cp:0,gb:0,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:1,pa:4,ho:0,epc:0,epoc:0.4,ep:0,ebu:0.4},
        { name:'Blake Acres', rating:1.6, tog:90, k:7,hb:10,d:17,de:70.6,mg:238,i50:3,cp:3,gb:1,m:3,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:4,pa:15,ho:0,epc:0.6,epoc:1.6,ep:3,ebu:-1.4},
        { name:'Harry McKay', rating:-1.3, tog:8, k:0,hb:1,d:1,de:0,mg:-2,i50:0,cp:0,gb:0,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:0,pa:0,ho:0,epc:-1.3,epoc:0,ep:0,ebu:-1.3},
        { name:'Will Hayward', rating:-1.8, tog:88, k:6,hb:5,d:11,de:45.5,mg:238,i50:3,cp:1,gb:1,m:3,im:0,cm:0,sg:2,g:0,b:2,xs:5,xsr:-3,ga:0,si:4,tk:0,pa:4,ho:0,epc:0,epoc:-2.9,ep:0.6,ebu:-3.7},
      ]},
      R20: { opponent: 'Gold Coast', venue: 'Marvel', players: [
        { name:'George Hewett', rating:17.4, tog:74, k:11,hb:13,d:24,de:75,mg:293,i50:4,cp:9,gb:6,m:1,im:0,cm:0,sg:4,g:3,b:1,xs:13,xsr:6,ga:0,si:8,tk:2,pa:10,ho:0,epc:6.9,epoc:6.6,ep:6.2,ebu:7.3},
        { name:'Patrick Cripps', rating:17, tog:85, k:12,hb:18,d:30,de:63.3,mg:419,i50:8,cp:21,gb:12,m:2,im:0,cm:0,sg:4,g:1,b:1,xs:14.2,xsr:-7.2,ga:0,si:10,tk:5,pa:17,ho:0,epc:7.4,epoc:5.1,ep:10.6,ebu:2.2},
        { name:'Jagga Smith', rating:16.8, tog:79, k:12,hb:19,d:31,de:90.3,mg:153,i50:4,cp:10,gb:7,m:7,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:2,si:6,tk:5,pa:19,ho:0,epc:4,epoc:7.3,ep:7,ebu:4.9},
        { name:'Francis Evans', rating:16.5, tog:81, k:10,hb:7,d:17,de:82.4,mg:152,i50:2,cp:10,gb:7,m:3,im:0,cm:0,sg:4,g:2,b:2,xs:17.4,xsr:-3.4,ga:1,si:8,tk:6,pa:13,ho:0,epc:1,epoc:9.2,ep:8.2,ebu:1.2},
        { name:'Sam Walsh', rating:15, tog:76, k:15,hb:16,d:31,de:83.9,mg:443,i50:5,cp:9,gb:6,m:7,im:0,cm:0,sg:1,g:0,b:0,xs:2.5,xsr:-2.5,ga:1,si:8,tk:5,pa:25,ho:0,epc:1.1,epoc:8,ep:7,ebu:2.7},
        { name:'Oliver Florent', rating:14.9, tog:77, k:20,hb:5,d:25,de:88,mg:510,i50:3,cp:6,gb:4,m:5,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:6,tk:0,pa:7,ho:0,epc:0,epoc:13.3,ep:5.9,ebu:7.3},
        { name:'Talor Byrne', rating:14.4, tog:72, k:11,hb:6,d:17,de:70.6,mg:284,i50:5,cp:7,gb:3,m:6,im:0,cm:1,sg:6,g:3,b:2,xs:24,xsr:-4,ga:2,si:12,tk:4,pa:15,ho:0,epc:1.3,epoc:10.5,ep:7.7,ebu:5.5},
        { name:'Brodie Kemp', rating:10.1, tog:93, k:6,hb:8,d:14,de:71.4,mg:79,i50:1,cp:7,gb:6,m:1,im:0,cm:0,sg:1,g:0,b:1,xs:3.8,xsr:-2.8,ga:2,si:5,tk:3,pa:8,ho:0,epc:-0.2,epoc:6.6,ep:4.6,ebu:1.8},
        { name:'Marc Pittonet', rating:9.8, tog:73, k:3,hb:5,d:8,de:87.5,mg:51,i50:2,cp:6,gb:4,m:1,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:2,pa:9,ho:17,epc:3.9,epoc:2.1,ep:4.9,ebu:-1},
        { name:'Lewis Young', rating:9.4, tog:72, k:7,hb:11,d:18,de:77.8,mg:191,i50:1,cp:9,gb:5,m:6,im:2,cm:2,sg:5,g:1,b:2,xs:14.2,xsr:-6.2,ga:0,si:6,tk:1,pa:6,ho:5,epc:1.9,epoc:7,ep:9.6,ebu:0.3},
        { name:'Will Hayward', rating:8.9, tog:87, k:8,hb:8,d:16,de:75,mg:172,i50:0,cp:6,gb:4,m:5,im:0,cm:2,sg:5,g:3,b:1,xs:16.6,xsr:2.4,ga:0,si:7,tk:1,pa:7,ho:0,epc:0,epoc:7.5,ep:6.3,ebu:4.1},
        { name:'Blake Acres', rating:8.4, tog:94, k:13,hb:8,d:21,de:81,mg:294,i50:2,cp:6,gb:4,m:9,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:3,pa:11,ho:0,epc:0.5,epoc:5.9,ep:5.1,ebu:0.8},
        { name:'Cooper Lord', rating:8.3, tog:78, k:12,hb:11,d:23,de:82.6,mg:226,i50:0,cp:4,gb:3,m:8,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:7,tk:1,pa:7,ho:0,epc:1.4,epoc:3.4,ep:4.3,ebu:0},
        { name:'Wade Derksen', rating:7.7, tog:81, k:12,hb:6,d:18,de:72.2,mg:334,i50:1,cp:7,gb:3,m:8,im:3,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:0,pa:4,ho:0,epc:0,epoc:8.2,ep:6.9,ebu:0.2},
        { name:'Billy Wilson', rating:7.2, tog:84, k:16,hb:8,d:24,de:75,mg:406,i50:4,cp:3,gb:3,m:10,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:7,tk:2,pa:11,ho:0,epc:0,epoc:5.2,ep:3.2,ebu:1.8},
        { name:'Lachlan Cowan', rating:6.5, tog:82, k:14,hb:3,d:17,de:82.4,mg:225,i50:1,cp:5,gb:2,m:10,im:4,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:4,tk:5,pa:11,ho:0,epc:1.7,epoc:3.7,ep:6.4,ebu:-1.2},
        { name:'Nick Haynes', rating:5.3, tog:88, k:19,hb:5,d:24,de:75,mg:435,i50:2,cp:3,gb:1,m:13,im:5,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:1,pa:7,ho:0,epc:0,epoc:4.8,ep:5.8,ebu:0.6},
        { name:'Ben Ainsworth', rating:4.7, tog:81, k:14,hb:5,d:19,de:68.4,mg:359,i50:3,cp:3,gb:1,m:9,im:0,cm:1,sg:5,g:1,b:2,xs:15.2,xsr:-7.2,ga:0,si:4,tk:1,pa:9,ho:0,epc:-0.1,epoc:3.9,ep:4,ebu:0.5},
        { name:'Adam Cerra', rating:4.1, tog:85, k:9,hb:11,d:20,de:80,mg:171,i50:2,cp:2,gb:2,m:6,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:1,pa:7,ho:0,epc:0,epoc:0.5,ep:1.8,ebu:-0.4},
        { name:'Mitch McGovern', rating:4, tog:82, k:8,hb:1,d:9,de:66.7,mg:113,i50:1,cp:1,gb:0,m:4,im:0,cm:0,sg:3,g:2,b:0,xs:10.3,xsr:1.7,ga:0,si:3,tk:1,pa:6,ho:0,epc:0,epoc:2.6,ep:3.1,ebu:1},
        { name:'Harry Dean', rating:3.6, tog:87, k:10,hb:3,d:13,de:84.6,mg:174,i50:1,cp:2,gb:1,m:6,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:1,pa:6,ho:0,epc:0,epoc:5.8,ep:3.7,ebu:0.8},
        { name:'Matthew Cottrell', rating:1.8, tog:80, k:13,hb:4,d:17,de:52.9,mg:328,i50:5,cp:3,gb:3,m:6,im:0,cm:0,sg:1,g:0,b:0,xs:2.4,xsr:-2.4,ga:0,si:1,tk:2,pa:12,ho:0,epc:-0.1,epoc:-0.3,ep:1.9,ebu:-2.2},
        { name:'Nic Newman', rating:0.9, tog:6, k:1,hb:1,d:2,de:50,mg:2,i50:0,cp:1,gb:1,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:1,ho:0,epc:0,epoc:1.1,ep:0.8,ebu:0.3},
      ]},
      R21: { opponent: 'Brisbane', venue: 'Marvel', players: [
        { name:'George Hewett', rating:24.6, tog:76, k:18,hb:15,d:33,de:87.9,mg:507,i50:8,cp:13,gb:8,m:11,im:3,cm:0,sg:2,g:1,b:0,xs:6.1,xsr:-0.1,ga:1,si:11,tk:3,pa:18,ho:0,epc:8.9,epoc:9.7,ep:9.4,ebu:10},
        { name:'Jagga Smith', rating:24.1, tog:78, k:8,hb:21,d:29,de:96.6,mg:330,i50:5,cp:10,gb:9,m:2,im:0,cm:0,sg:2,g:2,b:0,xs:5.3,xsr:6.7,ga:1,si:12,tk:3,pa:12,ho:0,epc:5.2,epoc:14.2,ep:6.5,ebu:13.5},
        { name:'Oliver Florent', rating:17.2, tog:85, k:19,hb:7,d:26,de:92.3,mg:485,i50:2,cp:3,gb:2,m:3,im:1,cm:0,sg:1,g:1,b:0,xs:2.6,xsr:3.4,ga:1,si:6,tk:2,pa:10,ho:0,epc:1,epoc:14.5,ep:4.2,ebu:10.8},
        { name:'Will Hayward', rating:15.6, tog:78, k:13,hb:10,d:23,de:78.3,mg:372,i50:2,cp:9,gb:7,m:8,im:0,cm:1,sg:3,g:1,b:0,xs:9.1,xsr:-3.1,ga:2,si:11,tk:2,pa:8,ho:0,epc:0.5,epoc:13.5,ep:8.6,ebu:4.9},
        { name:'Adam Cerra', rating:14, tog:79, k:12,hb:9,d:21,de:76.2,mg:539,i50:3,cp:5,gb:4,m:8,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:2,si:5,tk:3,pa:11,ho:0,epc:0.7,epoc:9.8,ep:4.9,ebu:3.9},
        { name:'Sam Walsh', rating:13, tog:78, k:14,hb:13,d:27,de:88.9,mg:329,i50:4,cp:7,gb:7,m:3,im:0,cm:0,sg:3,g:1,b:1,xs:8.4,xsr:-1.4,ga:0,si:8,tk:1,pa:18,ho:0,epc:3.9,epoc:8.3,ep:4.3,ebu:9.3},
        { name:'Harry McKay', rating:12.5, tog:87, k:16,hb:4,d:20,de:80,mg:416,i50:7,cp:8,gb:1,m:10,im:0,cm:2,sg:4,g:3,b:1,xs:17.4,xsr:1.6,ga:0,si:8,tk:1,pa:7,ho:2,epc:0.9,epoc:9.4,ep:8.2,ebu:2.3},
        { name:'Brodie Kemp', rating:12.5, tog:90, k:10,hb:2,d:12,de:66.7,mg:239,i50:2,cp:5,gb:3,m:8,im:0,cm:2,sg:6,g:5,b:1,xs:24.5,xsr:6.5,ga:1,si:9,tk:1,pa:8,ho:0,epc:-1.5,epoc:13.4,ep:8,ebu:4.8},
        { name:'Talor Byrne', rating:12.5, tog:70, k:7,hb:5,d:12,de:83.3,mg:261,i50:2,cp:3,gb:3,m:3,im:0,cm:0,sg:3,g:2,b:1,xs:8.8,xsr:4.2,ga:3,si:9,tk:1,pa:18,ho:0,epc:0,epoc:11.9,ep:2.6,ebu:10.4},
        { name:'Lewis Young', rating:12.3, tog:78, k:4,hb:6,d:10,de:90,mg:92,i50:0,cp:5,gb:1,m:3,im:0,cm:0,sg:1,g:1,b:0,xs:2.6,xsr:3.4,ga:2,si:6,tk:3,pa:12,ho:1,epc:2.9,epoc:9.6,ep:4.5,ebu:6.7},
        { name:'Marc Pittonet', rating:11.6, tog:68, k:8,hb:4,d:12,de:66.7,mg:235,i50:3,cp:8,gb:4,m:3,im:1,cm:2,sg:1,g:1,b:0,xs:4.3,xsr:1.7,ga:0,si:3,tk:2,pa:9,ho:21,epc:4.7,epoc:7.6,ep:7.6,ebu:6.3},
        { name:'Cooper Lord', rating:11.2, tog:73, k:18,hb:6,d:24,de:95.8,mg:533,i50:5,cp:1,gb:0,m:9,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:1,pa:14,ho:0,epc:0,epoc:11.4,ep:1.9,ebu:9.5},
        { name:'Patrick Cripps', rating:11.2, tog:74, k:9,hb:9,d:18,de:72.2,mg:251,i50:2,cp:11,gb:9,m:2,im:0,cm:1,sg:1,g:0,b:0,xs:2.4,xsr:-2.4,ga:0,si:5,tk:3,pa:11,ho:0,epc:5.7,epoc:1,ep:7,ebu:0.3},
        { name:'Wade Derksen', rating:10.8, tog:85, k:14,hb:4,d:18,de:77.8,mg:219,i50:1,cp:6,gb:4,m:11,im:6,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:0,pa:1,ho:0,epc:0.2,epoc:8.8,ep:10,ebu:-1},
        { name:'Mitch McGovern', rating:10.2, tog:77, k:4,hb:6,d:10,de:80,mg:67,i50:2,cp:6,gb:4,m:2,im:0,cm:1,sg:1,g:1,b:0,xs:2.1,xsr:3.9,ga:1,si:7,tk:0,pa:4,ho:0,epc:4,epoc:3.4,ep:5.6,ebu:4.2},
        { name:'Francis Evans', rating:9.7, tog:77, k:4,hb:3,d:7,de:71.4,mg:108,i50:1,cp:3,gb:2,m:1,im:0,cm:0,sg:2,g:1,b:1,xs:6.7,xsr:0.3,ga:1,si:6,tk:3,pa:16,ho:0,epc:0.9,epoc:6.9,ep:1.9,ebu:5.8},
        { name:'Matthew Cottrell', rating:9.2, tog:77, k:7,hb:5,d:12,de:83.3,mg:192,i50:3,cp:2,gb:0,m:5,im:0,cm:1,sg:2,g:1,b:1,xs:5.5,xsr:1.5,ga:2,si:7,tk:4,pa:19,ho:0,epc:0,epoc:4.5,ep:2.1,ebu:3.8},
        { name:'Billy Wilson', rating:8, tog:78, k:15,hb:3,d:18,de:88.9,mg:539,i50:3,cp:2,gb:2,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:8,tk:0,pa:10,ho:0,epc:1.5,epoc:5.5,ep:2,ebu:5.4},
        { name:'Lachlan Cowan', rating:6.9, tog:80, k:10,hb:4,d:14,de:71.4,mg:274,i50:1,cp:8,gb:6,m:5,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:1,pa:9,ho:0,epc:0.4,epoc:6.4,ep:6.5,ebu:-1},
        { name:'Nick Haynes', rating:6, tog:67, k:9,hb:4,d:13,de:84.6,mg:142,i50:1,cp:4,gb:3,m:7,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:0,pa:3,ho:0,epc:1,epoc:4,ep:4.9,ebu:-0.6},
        { name:'Harry Dean', rating:4.9, tog:89, k:6,hb:9,d:15,de:66.7,mg:143,i50:0,cp:2,gb:2,m:4,im:2,cm:0,sg:1,g:1,b:0,xs:2.5,xsr:3.5,ga:0,si:2,tk:2,pa:8,ho:0,epc:0,epoc:4.3,ep:3.6,ebu:1.2},
        { name:'Blake Acres', rating:4.3, tog:82, k:10,hb:7,d:17,de:82.4,mg:328,i50:2,cp:2,gb:2,m:5,im:0,cm:0,sg:1,g:1,b:0,xs:5.1,xsr:0.9,ga:1,si:4,tk:1,pa:14,ho:0,epc:0.9,epoc:2.8,ep:1.1,ebu:5},
        { name:'Ben Ainsworth', rating:4.3, tog:76, k:8,hb:9,d:17,de:76.5,mg:219,i50:3,cp:1,gb:1,m:7,im:0,cm:0,sg:2,g:1,b:1,xs:6.7,xsr:0.3,ga:1,si:6,tk:1,pa:10,ho:0,epc:0,epoc:0.6,ep:1.4,ebu:0.2},
      ]},
      R22: { opponent: 'St Kilda', venue: 'Marvel', players: [
        { name:'Oliver Florent', rating:18.4, tog:87, k:15,hb:10,d:25,de:96,mg:433,i50:2,cp:5,gb:5,m:8,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:8,tk:5,pa:17,ho:0,epc:1.1,epoc:14,ep:5.4,ebu:9.8},
        { name:'Francis Evans', rating:18.1, tog:82, k:16,hb:6,d:22,de:68.2,mg:613,i50:12,cp:7,gb:3,m:8,im:0,cm:1,sg:2,g:1,b:1,xs:4.1,xsr:2.9,ga:2,si:10,tk:4,pa:15,ho:0,epc:0,epoc:14.6,ep:5.8,ebu:8},
        { name:'Marc Pittonet', rating:18.1, tog:71, k:12,hb:5,d:17,de:52.9,mg:196,i50:2,cp:12,gb:2,m:2,im:1,cm:2,sg:2,g:2,b:0,xs:9.7,xsr:2.3,ga:0,si:4,tk:3,pa:6,ho:25,epc:12.9,epoc:2.5,ep:10.8,ebu:3.2},
        { name:'Harry McKay', rating:12.8, tog:84, k:6,hb:3,d:9,de:77.8,mg:97,i50:1,cp:5,gb:1,m:4,im:0,cm:2,sg:3,g:3,b:0,xs:9,xsr:9,ga:0,si:3,tk:1,pa:5,ho:1,epc:1.2,epoc:10.6,ep:5.3,ebu:6.2},
        { name:'Sam Walsh', rating:12.6, tog:80, k:12,hb:14,d:26,de:80.8,mg:383,i50:6,cp:10,gb:6,m:4,im:0,cm:0,sg:3,g:1,b:0,xs:6.8,xsr:-0.8,ga:0,si:8,tk:2,pa:16,ho:0,epc:4.3,epoc:4.2,ep:5,ebu:3.5},
        { name:'Talor Byrne', rating:10.7, tog:73, k:7,hb:6,d:13,de:84.6,mg:186,i50:3,cp:5,gb:3,m:7,im:0,cm:0,sg:2,g:1,b:0,xs:7.7,xsr:-1.7,ga:1,si:6,tk:1,pa:8,ho:0,epc:1.4,epoc:7.8,ep:3.7,ebu:5},
        { name:'Adam Cerra', rating:10.6, tog:78, k:15,hb:9,d:24,de:79.2,mg:390,i50:2,cp:4,gb:4,m:5,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:7,tk:4,pa:11,ho:0,epc:1.6,epoc:6.1,ep:3.6,ebu:5.3},
        { name:'Ben Ainsworth', rating:10.6, tog:74, k:5,hb:7,d:12,de:91.7,mg:146,i50:2,cp:4,gb:3,m:1,im:0,cm:0,sg:2,g:2,b:0,xs:7.7,xsr:4.3,ga:0,si:7,tk:1,pa:8,ho:0,epc:0.2,epoc:8.7,ep:2.8,ebu:8.6},
        { name:'Harry Dean', rating:9.7, tog:78, k:6,hb:2,d:8,de:100,mg:153,i50:1,cp:3,gb:3,m:3,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:2,tk:2,pa:12,ho:0,epc:0,epoc:8.9,ep:2.9,ebu:3.9},
        { name:'Wade Derksen', rating:9.5, tog:82, k:10,hb:6,d:16,de:93.8,mg:166,i50:1,cp:3,gb:3,m:4,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:4,ho:0,epc:0,epoc:7.6,ep:2.7,ebu:2.3},
        { name:'George Hewett', rating:8.7, tog:78, k:11,hb:15,d:26,de:76.9,mg:173,i50:3,cp:8,gb:7,m:4,im:0,cm:0,sg:1,g:0,b:1,xs:2.8,xsr:-1.8,ga:1,si:6,tk:4,pa:13,ho:0,epc:3.9,epoc:-0.1,ep:4.3,ebu:-0.3},
        { name:'Patrick Cripps', rating:8.7, tog:78, k:12,hb:14,d:26,de:65.4,mg:311,i50:3,cp:12,gb:3,m:5,im:0,cm:2,sg:2,g:0,b:1,xs:5.4,xsr:-4.4,ga:0,si:8,tk:4,pa:18,ho:1,epc:4.8,epoc:1.1,ep:6.1,ebu:0.2},
        { name:'Lachlan Cowan', rating:8.5, tog:81, k:11,hb:4,d:15,de:66.7,mg:258,i50:3,cp:5,gb:4,m:7,im:3,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:2,pa:8,ho:0,epc:0,epoc:5.6,ep:6.3,ebu:-2.4},
        { name:'Brodie Kemp', rating:8.4, tog:82, k:6,hb:2,d:8,de:62.5,mg:149,i50:0,cp:4,gb:1,m:5,im:0,cm:1,sg:5,g:2,b:2,xs:15.7,xsr:-1.7,ga:1,si:6,tk:2,pa:11,ho:0,epc:0,epoc:7.2,ep:7.4,ebu:-0.2},
        { name:'Nick Haynes', rating:8.2, tog:91, k:13,hb:7,d:20,de:85,mg:185,i50:0,cp:3,gb:2,m:13,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:3,ho:0,epc:1.4,epoc:5.7,ep:2.6,ebu:1.4},
        { name:'Matthew Cottrell', rating:8, tog:80, k:6,hb:10,d:16,de:87.5,mg:182,i50:2,cp:3,gb:3,m:3,im:0,cm:0,sg:1,g:0,b:1,xs:1.8,xsr:-0.8,ga:2,si:6,tk:4,pa:16,ho:0,epc:0,epoc:7.2,ep:2.8,ebu:4.1},
        { name:'Billy Wilson', rating:7.9, tog:79, k:12,hb:9,d:21,de:71.4,mg:401,i50:1,cp:3,gb:3,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:3,pa:11,ho:0,epc:0,epoc:5.1,ep:2.8,ebu:1.1},
        { name:'Cooper Lord', rating:7.9, tog:70, k:11,hb:7,d:18,de:94.4,mg:348,i50:1,cp:2,gb:1,m:5,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:4,pa:14,ho:0,epc:0,epoc:5.1,ep:2.3,ebu:2.7},
        { name:'Blake Acres', rating:6.7, tog:78, k:14,hb:6,d:20,de:85,mg:264,i50:3,cp:5,gb:4,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:5,pa:13,ho:0,epc:1.4,epoc:4.7,ep:3.6,ebu:1.9},
        { name:'Will Hayward', rating:6.4, tog:79, k:13,hb:6,d:19,de:68.4,mg:368,i50:2,cp:6,gb:5,m:9,im:1,cm:0,sg:4,g:2,b:1,xs:12,xsr:1,ga:1,si:7,tk:0,pa:10,ho:0,epc:-1.2,epoc:5.7,ep:5.3,ebu:2.2},
        { name:'Mitch McGovern', rating:1.7, tog:78, k:9,hb:6,d:15,de:66.7,mg:259,i50:3,cp:3,gb:3,m:6,im:0,cm:0,sg:3,g:2,b:1,xs:13.2,xsr:-0.2,ga:0,si:8,tk:2,pa:10,ho:0,epc:0,epoc:-1.2,ep:2.8,ebu:-2.2},
        { name:'Jagga Smith', rating:1.1, tog:68, k:10,hb:11,d:21,de:57.1,mg:240,i50:2,cp:4,gb:3,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:4,tk:2,pa:16,ho:0,epc:-0.8,epoc:-1.8,ep:2,ebu:-3.2},
        { name:'Lewis Young', rating:0.3, tog:70, k:3,hb:5,d:8,de:62.5,mg:44,i50:1,cp:2,gb:1,m:3,im:1,cm:1,sg:2,g:0,b:2,xs:8.8,xsr:-6.8,ga:0,si:6,tk:4,pa:6,ho:6,epc:0.1,epoc:-2.2,ep:6.2,ebu:-7.9},
      ]},
      R23: { opponent: 'Western Bulldogs', venue: 'Marvel', players: [
        { name:'Blake Acres', rating:17.5, tog:85, k:25,hb:7,d:32,de:71.9,mg:615,i50:7,cp:8,gb:8,m:10,im:0,cm:0,sg:1,g:1,b:0,xs:4.2,xsr:1.8,ga:2,si:7,tk:1,pa:12,ho:0,epc:5.3,epoc:8.6,ep:5.4,ebu:8.5},
        { name:'Patrick Cripps', rating:16.6, tog:76, k:10,hb:24,d:34,de:73.5,mg:411,i50:4,cp:18,gb:7,m:1,im:0,cm:0,sg:2,g:0,b:2,xs:5.8,xsr:-3.8,ga:0,si:6,tk:6,pa:26,ho:0,epc:11.6,epoc:-1.4,ep:7.8,ebu:4.3},
        { name:'Oliver Florent', rating:16.4, tog:80, k:21,hb:7,d:28,de:92.9,mg:447,i50:2,cp:7,gb:5,m:10,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:4,pa:10,ho:0,epc:0.3,epoc:13.8,ep:8.1,ebu:6.9},
        { name:'Sam Walsh', rating:16.3, tog:77, k:17,hb:16,d:33,de:75.8,mg:318,i50:3,cp:8,gb:8,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:4,pa:21,ho:0,epc:3.4,epoc:7,ep:5.7,ebu:4.6},
        { name:'Marc Pittonet', rating:15.4, tog:71, k:7,hb:8,d:15,de:86.7,mg:159,i50:0,cp:11,gb:3,m:2,im:0,cm:1,sg:1,g:1,b:0,xs:2.6,xsr:3.4,ga:0,si:5,tk:1,pa:6,ho:32,epc:10.5,epoc:3.8,ep:7.6,ebu:7.3},
        { name:'Harry McKay', rating:14.3, tog:80, k:11,hb:6,d:17,de:58.8,mg:200,i50:2,cp:11,gb:2,m:4,im:0,cm:0,sg:3,g:2,b:1,xs:9.4,xsr:3.6,ga:0,si:4,tk:3,pa:9,ho:5,epc:4.3,epoc:7.8,ep:7.9,ebu:3.7},
        { name:'Nick Haynes', rating:13.5, tog:82, k:19,hb:7,d:26,de:76.9,mg:450,i50:2,cp:7,gb:6,m:11,im:4,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:3,pa:5,ho:0,epc:0,epoc:9.6,ep:9.2,ebu:0.7},
        { name:'Francis Evans', rating:12.8, tog:79, k:10,hb:5,d:15,de:60,mg:258,i50:4,cp:7,gb:5,m:4,im:0,cm:0,sg:2,g:2,b:0,xs:6.5,xsr:5.5,ga:0,si:5,tk:2,pa:14,ho:0,epc:0,epoc:10.6,ep:5.9,ebu:4.8},
        { name:'Matthew Cottrell', rating:11.3, tog:80, k:10,hb:7,d:17,de:88.2,mg:179,i50:2,cp:5,gb:4,m:7,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:1,pa:12,ho:0,epc:0,epoc:9.6,ep:4.4,ebu:4.8},
        { name:'Billy Wilson', rating:11.3, tog:75, k:17,hb:10,d:27,de:92.6,mg:336,i50:2,cp:4,gb:4,m:7,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:3,pa:16,ho:0,epc:0.5,epoc:8.3,ep:3.1,ebu:5.6},
        { name:'George Hewett', rating:9.4, tog:77, k:12,hb:18,d:30,de:83.3,mg:111,i50:2,cp:9,gb:7,m:12,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:8,pa:23,ho:0,epc:4.2,epoc:1.1,ep:6.4,ebu:-0.8},
        { name:'Cooper Lord', rating:8.7, tog:82, k:13,hb:4,d:17,de:82.4,mg:333,i50:2,cp:2,gb:1,m:8,im:1,cm:0,sg:1,g:1,b:0,xs:3.2,xsr:2.8,ga:0,si:3,tk:1,pa:17,ho:0,epc:-0.9,epoc:5.7,ep:2.5,ebu:2.3},
        { name:'Adam Cerra', rating:7.6, tog:85, k:11,hb:13,d:24,de:79.2,mg:274,i50:0,cp:4,gb:4,m:6,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:3,pa:17,ho:0,epc:2.7,epoc:2.3,ep:3.3,ebu:0.5},
        { name:'Jagga Smith', rating:7, tog:75, k:15,hb:10,d:25,de:68,mg:381,i50:6,cp:8,gb:5,m:3,im:0,cm:0,sg:1,g:0,b:0,xs:3.7,xsr:-3.7,ga:0,si:6,tk:3,pa:19,ho:0,epc:0.8,epoc:3.7,ep:5.1,ebu:1.5},
        { name:'Will Hayward', rating:7, tog:51, k:10,hb:4,d:14,de:78.6,mg:233,i50:1,cp:2,gb:0,m:7,im:2,cm:2,sg:3,g:3,b:0,xs:13.9,xsr:4.1,ga:0,si:4,tk:1,pa:5,ho:0,epc:0,epoc:8.2,ep:5.9,ebu:3.8},
        { name:'Harry Dean', rating:6.8, tog:80, k:10,hb:7,d:17,de:64.7,mg:214,i50:1,cp:8,gb:4,m:7,im:3,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:2,pa:14,ho:0,epc:0,epoc:7.9,ep:9.4,ebu:-1.1},
        { name:'Jacob Weitering', rating:5.5, tog:86, k:12,hb:4,d:16,de:87.5,mg:172,i50:1,cp:2,gb:1,m:10,im:4,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:4,ho:0,epc:0,epoc:5.4,ep:5.1,ebu:-1.1},
        { name:'Brodie Kemp', rating:5.3, tog:95, k:4,hb:3,d:7,de:85.7,mg:91,i50:0,cp:3,gb:3,m:3,im:0,cm:0,sg:1,g:1,b:0,xs:4,xsr:2,ga:1,si:3,tk:4,pa:12,ho:0,epc:0,epoc:3.7,ep:2.5,ebu:2.2},
        { name:'Wade Derksen', rating:5, tog:69, k:6,hb:3,d:9,de:77.8,mg:98,i50:1,cp:3,gb:3,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:2,si:3,tk:3,pa:6,ho:0,epc:0,epoc:2,ep:2.1,ebu:0.7},
        { name:'Lachlan Cowan', rating:3.3, tog:88, k:7,hb:7,d:14,de:71.4,mg:116,i50:1,cp:3,gb:3,m:6,im:3,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:1,tk:3,pa:12,ho:0,epc:-0.6,epoc:1.6,ep:3.6,ebu:-2},
        { name:'Talor Byrne', rating:2.3, tog:77, k:7,hb:2,d:9,de:66.7,mg:173,i50:2,cp:2,gb:1,m:6,im:0,cm:0,sg:2,g:0,b:0,xs:6.1,xsr:-6.1,ga:0,si:4,tk:4,pa:17,ho:0,epc:0,epoc:1.5,ep:2,ebu:1},
        { name:'Ben Ainsworth', rating:0.6, tog:78, k:7,hb:12,d:19,de:73.7,mg:98,i50:2,cp:1,gb:1,m:6,im:0,cm:0,sg:1,g:0,b:1,xs:1.9,xsr:-0.9,ga:0,si:4,tk:0,pa:13,ho:0,epc:0,epoc:-2,ep:1.4,ebu:-3.1},
        { name:'Mitch McGovern', rating:0.3, tog:72, k:7,hb:4,d:11,de:63.6,mg:222,i50:1,cp:5,gb:2,m:8,im:0,cm:2,sg:3,g:1,b:2,xs:9.6,xsr:-1.6,ga:1,si:5,tk:2,pa:13,ho:0,epc:0,epoc:-1.6,ep:6.4,ebu:-3.8},
      ]},
      R24: { opponent: 'Fremantle', venue: 'Marvel', players: [
        { name:'Ben Ainsworth', rating:19, tog:78, k:12,hb:8,d:20,de:80,mg:447,i50:6,cp:5,gb:4,m:10,im:0,cm:1,sg:4,g:3,b:1,xs:11.5,xsr:7.5,ga:2,si:9,tk:1,pa:8,ho:0,epc:-1.2,epoc:18.3,ep:5.2,ebu:13.1},
        { name:'Sam Walsh', rating:18.8, tog:75, k:16,hb:16,d:32,de:75,mg:492,i50:4,cp:13,gb:10,m:4,im:0,cm:0,sg:2,g:1,b:1,xs:7.8,xsr:-0.8,ga:1,si:8,tk:1,pa:11,ho:0,epc:6.6,epoc:8,ep:5.2,ebu:10.3},
        { name:'Francis Evans', rating:18.3, tog:74, k:6,hb:5,d:11,de:90.9,mg:200,i50:2,cp:5,gb:4,m:4,im:0,cm:1,sg:5,g:5,b:0,xs:22.6,xsr:7.4,ga:1,si:9,tk:2,pa:10,ho:0,epc:0,epoc:14.6,ep:5.1,ebu:9.5},
        { name:'Jagga Smith', rating:16.7, tog:74, k:14,hb:17,d:31,de:87.1,mg:287,i50:5,cp:9,gb:8,m:3,im:0,cm:0,sg:2,g:1,b:1,xs:5.3,xsr:1.7,ga:0,si:10,tk:3,pa:14,ho:0,epc:4.4,epoc:9.4,ep:4.8,ebu:8.9},
        { name:'Marc Pittonet', rating:15.3, tog:74, k:8,hb:9,d:17,de:64.7,mg:52,i50:0,cp:8,gb:4,m:3,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:2,pa:10,ho:20,epc:7.8,epoc:5,ep:7.6,ebu:2.2},
        { name:'George Hewett', rating:15, tog:73, k:14,hb:15,d:29,de:69,mg:234,i50:4,cp:13,gb:10,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:8,tk:2,pa:10,ho:0,epc:4.5,epoc:4.9,ep:8.5,ebu:3.1},
        { name:'Brodie Kemp', rating:14.6, tog:91, k:11,hb:2,d:13,de:76.9,mg:237,i50:6,cp:3,gb:1,m:5,im:0,cm:0,sg:4,g:3,b:0,xs:14.3,xsr:3.7,ga:2,si:8,tk:3,pa:7,ho:0,epc:0,epoc:11.1,ep:2.4,ebu:8.7},
        { name:'Patrick Cripps', rating:13.5, tog:78, k:8,hb:16,d:24,de:79.2,mg:278,i50:5,cp:10,gb:5,m:2,im:0,cm:0,sg:1,g:1,b:0,xs:3,xsr:3,ga:1,si:9,tk:7,pa:19,ho:0,epc:7.9,epoc:4.4,ep:5.5,ebu:6.3},
        { name:'Oliver Florent', rating:12.7, tog:76, k:16,hb:13,d:29,de:75.9,mg:420,i50:4,cp:6,gb:6,m:5,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:1,pa:8,ho:0,epc:0.8,epoc:7.7,ep:5.6,ebu:3.5},
        { name:'Blake Acres', rating:11.1, tog:74, k:12,hb:5,d:17,de:88.2,mg:123,i50:3,cp:4,gb:4,m:5,im:0,cm:0,sg:1,g:1,b:0,xs:5.6,xsr:0.4,ga:1,si:6,tk:1,pa:13,ho:0,epc:0.9,epoc:7.2,ep:3.7,ebu:5.5},
        { name:'Matthew Cottrell', rating:8.3, tog:81, k:8,hb:9,d:17,de:70.6,mg:243,i50:4,cp:5,gb:5,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:2,si:5,tk:1,pa:11,ho:0,epc:0,epoc:4.1,ep:5.2,ebu:-1.1},
        { name:'Lachlan Cowan', rating:8.3, tog:81, k:12,hb:4,d:16,de:81.3,mg:281,i50:0,cp:4,gb:3,m:8,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:2,pa:10,ho:0,epc:0,epoc:6.6,ep:5.6,ebu:0.5},
        { name:'Adam Cerra', rating:5.5, tog:87, k:16,hb:4,d:20,de:80,mg:410,i50:2,cp:1,gb:1,m:8,im:1,cm:0,sg:1,g:0,b:0,xs:1.8,xsr:-1.8,ga:0,si:3,tk:2,pa:19,ho:0,epc:0,epoc:3.5,ep:2.7,ebu:1.4},
        { name:'Jacob Weitering', rating:5.5, tog:64, k:11,hb:3,d:14,de:100,mg:189,i50:1,cp:3,gb:2,m:10,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:0,pa:2,ho:0,epc:0,epoc:5.5,ep:3.2,ebu:1.6},
        { name:'Talor Byrne', rating:5.4, tog:73, k:4,hb:2,d:6,de:66.7,mg:76,i50:0,cp:2,gb:2,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:2,tk:3,pa:9,ho:0,epc:1.9,epoc:2,ep:1.6,ebu:2.3},
        { name:'Harry McKay', rating:4.9, tog:86, k:6,hb:1,d:7,de:57.1,mg:121,i50:1,cp:6,gb:1,m:4,im:0,cm:3,sg:5,g:2,b:1,xs:18.8,xsr:-5.8,ga:1,si:5,tk:0,pa:3,ho:0,epc:0.4,epoc:4,ep:8.2,ebu:-2.2},
        { name:'Billy Wilson', rating:4.3, tog:79, k:16,hb:2,d:18,de:88.9,mg:321,i50:1,cp:1,gb:1,m:9,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:1,pa:5,ho:0,epc:0,epoc:3.7,ep:2.5,ebu:1.2},
        { name:'Harry Dean', rating:4, tog:86, k:7,hb:5,d:12,de:91.7,mg:7,i50:0,cp:3,gb:1,m:7,im:0,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:1,pa:5,ho:0,epc:0,epoc:3,ep:2.5,ebu:-0.9},
        { name:'Lewis Young', rating:3.8, tog:67, k:7,hb:10,d:17,de:70.6,mg:125,i50:1,cp:7,gb:5,m:7,im:2,cm:0,sg:2,g:0,b:2,xs:6.6,xsr:-4.6,ga:0,si:4,tk:1,pa:3,ho:2,epc:2.9,epoc:1.2,ep:6.9,ebu:-4.2},
        { name:'Wade Derksen', rating:2.9, tog:83, k:13,hb:2,d:15,de:80,mg:157,i50:0,cp:4,gb:3,m:10,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:1,pa:2,ho:0,epc:0,epoc:2.9,ep:3.2,ebu:-0.7},
        { name:'Cooper Lord', rating:2.3, tog:82, k:11,hb:10,d:21,de:57.1,mg:148,i50:2,cp:6,gb:3,m:5,im:1,cm:2,sg:1,g:0,b:1,xs:4.2,xsr:-3.2,ga:0,si:6,tk:0,pa:10,ho:0,epc:0.8,epoc:-2.3,ep:5.4,ebu:-6.8},
        { name:'Oliver Hollands', rating:2.1, tog:85, k:9,hb:6,d:15,de:66.7,mg:162,i50:0,cp:1,gb:0,m:5,im:0,cm:0,sg:1,g:1,b:0,xs:3.1,xsr:2.9,ga:0,si:3,tk:4,pa:17,ho:0,epc:-2.1,epoc:2.4,ep:1.1,ebu:-0.7},
        { name:'Mitch McGovern', rating:1.3, tog:77, k:8,hb:4,d:12,de:50,mg:242,i50:1,cp:7,gb:4,m:4,im:0,cm:1,sg:3,g:0,b:2,xs:8.2,xsr:-6.2,ga:2,si:7,tk:1,pa:10,ho:0,epc:0,epoc:0.3,ep:7.5,ebu:-4.9},
      ]},
      R25: { opponent: 'Melbourne', venue: 'MCG', players: [
        { name:'Jagga Smith', rating:19.9, tog:73, k:12,hb:17,d:29,de:75.9,mg:269,i50:1,cp:15,gb:13,m:2,im:0,cm:0,sg:3,g:2,b:1,xs:12.7,xsr:0.3,ga:0,si:7,tk:2,pa:13,ho:0,epc:7.6,epoc:7.8,ep:9.8,ebu:5.6},
        { name:'Jacob Weitering', rating:17.5, tog:90, k:12,hb:6,d:18,de:88.9,mg:170,i50:1,cp:8,gb:4,m:12,im:6,cm:3,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:2,pa:4,ho:0,epc:0,epoc:17.7,ep:11.7,ebu:0.5},
        { name:'Ben Ainsworth', rating:16.7, tog:85, k:14,hb:7,d:21,de:81,mg:367,i50:4,cp:6,gb:4,m:8,im:0,cm:0,sg:5,g:3,b:1,xs:18.5,xsr:0.5,ga:1,si:9,tk:0,pa:3,ho:0,epc:0.6,epoc:13.3,ep:5.1,ebu:8.4},
        { name:'Sam Walsh', rating:14.5, tog:80, k:17,hb:22,d:39,de:71.8,mg:389,i50:5,cp:17,gb:12,m:6,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:8,tk:3,pa:17,ho:0,epc:6.2,epoc:3.9,ep:9.9,ebu:0.5},
        { name:'Harry Dean', rating:14.4, tog:85, k:11,hb:9,d:20,de:80,mg:134,i50:0,cp:10,gb:5,m:7,im:2,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:4,ho:0,epc:0,epoc:14,ep:9.8,ebu:-0.6},
        { name:'Nick Haynes', rating:12.6, tog:76, k:10,hb:9,d:19,de:94.7,mg:349,i50:2,cp:2,gb:1,m:11,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:2,pa:3,ho:0,epc:0,epoc:9.9,ep:2.7,ebu:2.9},
        { name:'Oliver Florent', rating:11.9, tog:79, k:17,hb:7,d:24,de:66.7,mg:532,i50:4,cp:7,gb:7,m:7,im:2,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:2,pa:13,ho:0,epc:-1.3,epoc:9.7,ep:7.6,ebu:3.2},
        { name:'Harry McKay', rating:10.8, tog:94, k:8,hb:4,d:12,de:83.3,mg:220,i50:1,cp:8,gb:4,m:4,im:0,cm:2,sg:3,g:2,b:1,xs:11.7,xsr:1.3,ga:1,si:5,tk:1,pa:5,ho:0,epc:1.2,epoc:9.6,ep:7.6,ebu:4.3},
        { name:'Oliver Hollands', rating:9.9, tog:82, k:15,hb:3,d:18,de:77.8,mg:540,i50:7,cp:3,gb:2,m:6,im:0,cm:0,sg:2,g:1,b:0,xs:5.9,xsr:0.1,ga:1,si:5,tk:4,pa:15,ho:0,epc:0,epoc:8.4,ep:2.1,ebu:4.3},
        { name:'Marc Pittonet', rating:9.8, tog:78, k:5,hb:8,d:13,de:53.8,mg:77,i50:1,cp:8,gb:5,m:1,im:0,cm:0,sg:1,g:0,b:1,xs:3.7,xsr:-2.7,ga:0,si:5,tk:2,pa:9,ho:17,epc:7.5,epoc:-2.6,ep:4.2,ebu:-1.6},
        { name:'Cooper Lord', rating:8.1, tog:84, k:8,hb:9,d:17,de:58.8,mg:192,i50:2,cp:6,gb:4,m:3,im:0,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:2,pa:13,ho:0,epc:0.9,epoc:5.9,ep:3.2,ebu:3.6},
        { name:'Patrick Cripps', rating:7.9, tog:79, k:8,hb:14,d:22,de:68.2,mg:226,i50:3,cp:12,gb:4,m:5,im:1,cm:2,sg:1,g:1,b:0,xs:5.4,xsr:0.6,ga:0,si:3,tk:3,pa:12,ho:0,epc:-2.1,epoc:8.7,ep:9.8,ebu:-0.4},
        { name:'Matthew Cottrell', rating:6.7, tog:72, k:15,hb:5,d:20,de:65,mg:363,i50:3,cp:7,gb:6,m:3,im:0,cm:0,sg:5,g:0,b:4,xs:15.1,xsr:-11.1,ga:0,si:7,tk:1,pa:9,ho:0,epc:1.3,epoc:3.1,ep:5.5,ebu:-2.3},
        { name:'Francis Evans', rating:6.1, tog:73, k:5,hb:6,d:11,de:63.6,mg:169,i50:5,cp:6,gb:3,m:1,im:0,cm:0,sg:1,g:0,b:1,xs:2.9,xsr:-1.9,ga:1,si:4,tk:8,pa:22,ho:0,epc:0.5,epoc:3.1,ep:4.7,ebu:-2},
        { name:'Billy Wilson', rating:5, tog:79, k:10,hb:4,d:14,de:78.6,mg:214,i50:0,cp:2,gb:2,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:2,pa:10,ho:0,epc:-0.7,epoc:3.6,ep:1,ebu:2.6},
        { name:'Adam Cerra', rating:4.8, tog:85, k:16,hb:10,d:26,de:88.5,mg:408,i50:1,cp:7,gb:5,m:8,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:6,tk:3,pa:15,ho:0,epc:0.8,epoc:2.5,ep:5.7,ebu:-2.4},
        { name:'Lewis Young', rating:4.6, tog:59, k:4,hb:5,d:9,de:77.8,mg:63,i50:1,cp:2,gb:2,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:7,ho:3,epc:0.9,epoc:2.2,ep:1.8,ebu:0.2},
        { name:'George Hewett', rating:4.4, tog:72, k:9,hb:11,d:20,de:80,mg:143,i50:1,cp:4,gb:3,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:3,tk:2,pa:12,ho:0,epc:-0.6,epoc:3.7,ep:2,ebu:1.8},
        { name:'Lachlan Cowan', rating:3.5, tog:85, k:12,hb:4,d:16,de:56.3,mg:321,i50:1,cp:2,gb:1,m:6,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:3,pa:14,ho:0,epc:0,epoc:1.2,ep:1.5,ebu:-1.4},
        { name:'Brodie Kemp', rating:2.9, tog:86, k:11,hb:3,d:14,de:64.3,mg:248,i50:2,cp:3,gb:1,m:10,im:0,cm:2,sg:3,g:1,b:2,xs:9.8,xsr:-1.8,ga:1,si:7,tk:1,pa:6,ho:0,epc:0,epoc:2.2,ep:5.2,ebu:-2.9},
        { name:'Mitch McGovern', rating:1.3, tog:69, k:5,hb:5,d:10,de:70,mg:118,i50:3,cp:5,gb:1,m:4,im:0,cm:2,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:1,tk:3,pa:15,ho:0,epc:0,epoc:0.4,ep:4.6,ebu:-1.7},
        { name:'Talor Byrne', rating:0.4, tog:59, k:3,hb:5,d:8,de:87.5,mg:91,i50:0,cp:2,gb:0,m:3,im:0,cm:0,sg:1,g:0,b:0,xs:1.5,xsr:-1.5,ga:1,si:4,tk:1,pa:14,ho:0,epc:0,epoc:0.5,ep:2.4,ebu:1.3},
        { name:'Blake Acres', rating:-0.3, tog:73, k:12,hb:5,d:17,de:64.7,mg:305,i50:0,cp:3,gb:3,m:6,im:1,cm:0,sg:3,g:0,b:3,xs:8.1,xsr:-5.1,ga:0,si:7,tk:2,pa:9,ho:0,epc:0,epoc:-1.7,ep:3.2,ebu:-3.7},
      ]},
      R26: { opponent: 'Geelong', venue: 'MCG', players: [
        { name:'Francis Evans', rating:15.9, tog:82, k:9,hb:2,d:11,de:90.9,mg:295,i50:4,cp:5,gb:2,m:2,im:0,cm:0,sg:3,g:2,b:0,xs:10.4,xsr:1.6,ga:2,si:8,tk:4,pa:12,ho:0,epc:0,epoc:14.4,ep:4.7,ebu:10.1},
        { name:'Patrick Cripps', rating:15.5, tog:81, k:12,hb:12,d:24,de:58.3,mg:279,i50:3,cp:13,gb:8,m:1,im:0,cm:0,sg:1,g:1,b:0,xs:1.7,xsr:4.3,ga:0,si:6,tk:2,pa:12,ho:0,epc:5.1,epoc:6.6,ep:5.5,ebu:8},
        { name:'Oliver Florent', rating:14.5, tog:83, k:14,hb:9,d:23,de:91.3,mg:408,i50:1,cp:4,gb:3,m:7,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:5,pa:14,ho:0,epc:2,epoc:11.1,ep:3.4,ebu:8.9},
        { name:'Marc Pittonet', rating:14.4, tog:72, k:7,hb:6,d:13,de:61.5,mg:165,i50:1,cp:7,gb:2,m:0,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:1,pa:10,ho:30,epc:7.6,epoc:2.7,ep:4.5,ebu:2.7},
        { name:'Adam Cerra', rating:12.5, tog:82, k:20,hb:3,d:23,de:87,mg:707,i50:3,cp:3,gb:2,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:7,pa:22,ho:0,epc:0.7,epoc:9.1,ep:2,ebu:8},
        { name:'Billy Wilson', rating:12.1, tog:84, k:17,hb:9,d:26,de:76.9,mg:536,i50:2,cp:7,gb:6,m:5,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:4,tk:3,pa:16,ho:0,epc:2.5,epoc:5.5,ep:5.3,ebu:2.6},
        { name:'Sam Walsh', rating:11.3, tog:78, k:12,hb:17,d:29,de:55.2,mg:485,i50:7,cp:11,gb:10,m:4,im:1,cm:0,sg:1,g:0,b:1,xs:3.1,xsr:-2.1,ga:1,si:7,tk:5,pa:16,ho:0,epc:3.8,epoc:5.1,ep:7.3,ebu:1.8},
        { name:'Lachlan Cowan', rating:10.1, tog:95, k:9,hb:7,d:16,de:81.3,mg:316,i50:1,cp:5,gb:4,m:3,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:3,pa:13,ho:0,epc:0.8,epoc:6.1,ep:3.3,ebu:1.4},
        { name:'George Hewett', rating:9.8, tog:76, k:14,hb:13,d:27,de:55.6,mg:353,i50:4,cp:12,gb:8,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:6,tk:11,pa:20,ho:0,epc:2.9,epoc:4.5,ep:7.4,ebu:-0.2},
        { name:'Jacob Weitering', rating:9.8, tog:83, k:9,hb:3,d:12,de:83.3,mg:290,i50:0,cp:2,gb:1,m:3,im:2,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:0,pa:4,ho:0,epc:0,epoc:10.4,ep:3.4,ebu:1.9},
        { name:'Harry McKay', rating:9, tog:85, k:4,hb:7,d:11,de:90.9,mg:120,i50:2,cp:5,gb:4,m:3,im:0,cm:0,sg:1,g:1,b:0,xs:4.5,xsr:1.5,ga:0,si:5,tk:3,pa:6,ho:0,epc:0,epoc:4.5,ep:3.7,ebu:1},
        { name:'Ben Ainsworth', rating:7.5, tog:74, k:11,hb:8,d:19,de:68.4,mg:284,i50:2,cp:4,gb:3,m:3,im:0,cm:0,sg:3,g:1,b:2,xs:9.6,xsr:-1.6,ga:1,si:8,tk:1,pa:9,ho:0,epc:1.7,epoc:4.6,ep:2.6,ebu:3.7},
        { name:'Matthew Cottrell', rating:6.5, tog:78, k:8,hb:1,d:9,de:55.6,mg:260,i50:2,cp:3,gb:2,m:4,im:0,cm:1,sg:2,g:1,b:1,xs:7.5,xsr:-0.5,ga:0,si:3,tk:2,pa:11,ho:0,epc:0,epoc:4.8,ep:3.5,ebu:1.1},
        { name:'Wade Derksen', rating:6.4, tog:84, k:6,hb:5,d:11,de:72.7,mg:154,i50:0,cp:6,gb:4,m:2,im:1,cm:1,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:3,tk:1,pa:7,ho:0,epc:0.7,epoc:6.5,ep:5.9,ebu:-1},
        { name:'Oliver Hollands', rating:6.1, tog:76, k:10,hb:9,d:19,de:63.2,mg:301,i50:2,cp:4,gb:2,m:6,im:1,cm:0,sg:1,g:1,b:0,xs:4.4,xsr:1.6,ga:0,si:4,tk:6,pa:18,ho:0,epc:-1.5,epoc:3,ep:3.6,ebu:-1.2},
        { name:'Jagga Smith', rating:6, tog:74, k:7,hb:14,d:21,de:76.2,mg:130,i50:2,cp:7,gb:6,m:3,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:5,tk:2,pa:10,ho:0,epc:2.6,epoc:-0.2,ep:1.9,ebu:0.5},
        { name:'Cooper Lord', rating:5.5, tog:75, k:9,hb:10,d:19,de:52.6,mg:330,i50:2,cp:7,gb:5,m:5,im:0,cm:0,sg:2,g:2,b:0,xs:6.7,xsr:5.3,ga:0,si:7,tk:7,pa:23,ho:0,epc:0.2,epoc:2.5,ep:4.8,ebu:1},
        { name:'Blake Acres', rating:4.9, tog:76, k:7,hb:7,d:14,de:50,mg:294,i50:3,cp:5,gb:4,m:3,im:0,cm:0,sg:2,g:0,b:2,xs:6.8,xsr:-4.8,ga:0,si:5,tk:0,pa:7,ho:0,epc:1.2,epoc:2,ep:4.1,ebu:-2.8},
        { name:'Talor Byrne', rating:3.5, tog:70, k:1,hb:5,d:6,de:66.7,mg:27,i50:0,cp:3,gb:3,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:5,tk:1,pa:17,ho:0,epc:0,epoc:0.6,ep:1.9,ebu:-0.7},
        { name:'Harry Dean', rating:2.4, tog:65, k:2,hb:3,d:5,de:80,mg:54,i50:0,cp:0,gb:0,m:3,im:1,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:0,tk:0,pa:5,ho:0,epc:0,epoc:1.6,ep:0.6,ebu:-0.2},
        { name:'Brodie Kemp', rating:0.9, tog:88, k:6,hb:2,d:8,de:50,mg:114,i50:2,cp:3,gb:1,m:4,im:0,cm:1,sg:4,g:2,b:1,xs:15.6,xsr:-2.6,ga:0,si:6,tk:0,pa:6,ho:0,epc:0,epoc:0.1,ep:3.1,ebu:-1.6},
        { name:'Mitch McGovern', rating:-0.1, tog:74, k:2,hb:1,d:3,de:66.7,mg:66,i50:1,cp:1,gb:1,m:2,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:1,si:2,tk:1,pa:13,ho:0,epc:0,epoc:0.6,ep:1.7,ebu:0.1},
        { name:'Lewis Young', rating:-0.3, tog:67, k:3,hb:4,d:7,de:42.9,mg:71,i50:1,cp:5,gb:4,m:1,im:0,cm:0,sg:0,g:0,b:0,xs:0,xsr:0,ga:0,si:2,tk:0,pa:3,ho:7,epc:0.8,epoc:-1.4,ep:2.9,ebu:-2.1},
      ]},
    };

// ------------------- Stat categories -------------------
    const STAT_CATEGORIES = {
      'Rating': [
        { key: 'rating', label: 'Player Rating', color: '#3b82f6' },
        { key: 'tog', label: 'Time on Ground %', color: '#8b5cf6' },
        { key: 'epc', label: 'Pre-Clearance Equity', color: '#f97316' },
        { key: 'epoc', label: 'Post-Clearance Equity', color: '#14b8a6' },
        { key: 'ep', label: 'Ball Winning', color: '#ef4444' },
        { key: 'ebu', label: 'Ball Use', color: '#22c55e' },
      ],
      'Disposal': [
        { key: 'd', label: 'Disposals', color: '#3b82f6' },
        { key: 'k', label: 'Kicks', color: '#60a5fa' },
        { key: 'hb', label: 'Handballs', color: '#93c5fd' },
        { key: 'de', label: 'Disposal Eff. %', color: '#22c55e' },
        { key: 'mg', label: 'Metres Gained', color: '#f59e0b' },
      ],
      'Contested': [
        { key: 'cp', label: 'Contested Poss.', color: '#ef4444' },
        { key: 'gb', label: 'Ground Ball Gets', color: '#f97316' },
        { key: 'tk', label: 'Tackles', color: '#ec4899' },
        { key: 'pa', label: 'Pressure Acts', color: '#d946ef' },
      ],
      'Scoring': [
        { key: 'g', label: 'Goals', color: '#22c55e' },
        { key: 'sg', label: 'Shots at Goal', color: '#84cc16' },
        { key: 'i50', label: 'Inside 50s', color: '#eab308' },
        { key: 'si', label: 'Score Involvements', color: '#f59e0b' },
        { key: 'xsr', label: 'xScore Rating', color: '#14b8a6' },
      ],
      'Marking': [
        { key: 'm', label: 'Marks', color: '#6366f1' },
        { key: 'im', label: 'Intercept Marks', color: '#818cf8' },
        { key: 'cm', label: 'Contested Marks', color: '#a78bfa' },
      ],
    };

// ------------------- Seed Wheelo ratings + builder -------------------
      const SEED_RATINGS = {
        OR: {
          1:  { rating: 13.80, tog: 80  }, // Patrick Cripps
          2:  { rating: 12.23, tog: 77  }, // Sam Walsh
          3:  { rating: 9.97,  tog: 95  }, // Jacob Weitering
          4:  { rating: 9.52,  tog: 96  }, // Harry McKay
          5:  { rating: 12.39, tog: 65  }, // George Hewett
          8:  { rating: 9.48,  tog: 79  }, // Mitch McGovern
          9:  { rating: 5.38,  tog: 80  }, // Harry Dean
          20: { rating: 10.55, tog: 79  }, // Zac Williams
          21: { rating: null,  tog: null }, // placeholder - not in game
          22: { rating: 5.72,  tog: 79  }, // Jagga Smith
          23: { rating: null,  tog: null }, // Blake Acres - not in game
          24: { rating: 8.05,  tog: 84  }, // Oliver Florent
          29: { rating: 9.16,  tog: 74  }, // Cooper Lord
          30: { rating: null,  tog: null }, // Matthew Cottrell - not in game
          31: { rating: 4.86,  tog: 61  }, // Liam Reidy
          32: { rating: 12.75, tog: 67  }, // Marc Pittonet
          33: { rating: null,  tog: null }, // Jesse Motlop - not in game
          34: { rating: 10.55, tog: 79  }, // Zac Williams (id 34)
          35: { rating: 7.77,  tog: 66  }, // Lachie Fogarty
          36: { rating: 6.67,  tog: 74  }, // Ben Ainsworth
          37: { rating: 6.68,  tog: 92  }, // Brodie Kemp
          38: { rating: 7.36,  tog: 75  }, // Will Hayward
          39: { rating: null,  tog: null }, // Talor Byrne - not in game
          40: { rating: null,  tog: null }, // Hudson O'Keeffe - not in game
          41: { rating: 5.69,  tog: 78  }, // Ashton Moir
          42: { rating: null,  tog: null }, // Francis Evans - not in game
          43: { rating: null,  tog: null }, // Flynn Young - not in game
          44: { rating: 9.33,  tog: 79  }, // Elijah Hollands
          45: { rating: 10.01, tog: 64  }, // Adam Saad (id 20 → player id 20)
          15: { rating: 7.27,  tog: 100 }, // Lewis Young
          28: { rating: 6.62,  tog: 75  }, // Campbell Chesser
          7:  { rating: 7.58,  tog: 82  }, // Oliver Hollands (id 7)
        }
      };

      // Build a name-keyed lookup for seeding from CSV (using RatingPoints column)
      const CSV_OR = {
        'Marc Pittonet':    { rating: 26.0, tog: 67  },
        'Ben Ainsworth':    { rating: 16.3, tog: 74  },
        'Sam Walsh':        { rating: 15.7, tog: 77  },
        'Zac Williams':     { rating: 14.9, tog: 79  },
        'Adam Saad':        { rating: 12.2, tog: 64  },
        'Oliver Florent':   { rating: 12.1, tog: 84  },
        'Cooper Lord':      { rating: 11.3, tog: 74  },
        'Harry Dean':       { rating: 11.2, tog: 80  },
        'Mitch McGovern':   { rating: 10.0, tog: 79  },
        'Patrick Cripps':   { rating: 8.9,  tog: 80  },
        'Oliver Hollands':  { rating: 7.5,  tog: 82  },
        'Ashton Moir':      { rating: 6.8,  tog: 78  },
        'Jagga Smith':      { rating: 6.0,  tog: 79  },
        'Will Hayward':     { rating: 6.0,  tog: 75  },
        'Elijah Hollands':  { rating: 5.9,  tog: 79  },
        'Jacob Weitering':  { rating: 5.8,  tog: 95  },
        'Brodie Kemp':      { rating: 5.4,  tog: 92  },
        'Lachie Fogarty':   { rating: 4.9,  tog: 66  },
        'Harry McKay':      { rating: 4.8,  tog: 96  },
        'Campbell Chesser': { rating: 3.7,  tog: 75  },
        'Lewis Young':      { rating: 3.6,  tog: 100 },
        'George Hewett':    { rating: 2.8,  tog: 65  },
        'Liam Reidy':       { rating: 1.8,  tog: 61  },
      };

      const CSV_R1 = {
        'Marc Pittonet':    { rating: 18.7, tog: 74  },
        'George Hewett':    { rating: 18.6, tog: 67  },
        'Mitch McGovern':   { rating: 16.0, tog: 82  },
        'Zac Williams':     { rating: 14.6, tog: 68  },
        'Jacob Weitering':  { rating: 14.4, tog: 95  },
        'Sam Walsh':        { rating: 13.4, tog: 83  },
        'Matthew Carroll':  { rating: 12.0, tog: 72  },
        'Will Hayward':     { rating: 12.0, tog: 74  },
        'Elijah Hollands':  { rating: 10.9, tog: 77  },
        'Jagga Smith':      { rating: 10.7, tog: 73  },
        'Patrick Cripps':   { rating: 8.4,  tog: 80  },
        'Ben Ainsworth':    { rating: 8.1,  tog: 78  },
        'Cooper Lord':      { rating: 7.6,  tog: 78  },
        'Harry McKay':      { rating: 5.7,  tog: 91  },
        'Oliver Florent':   { rating: 4.8,  tog: 80  },
        'Lachie Fogarty':   { rating: 3.5,  tog: 71  },
        'Campbell Chesser': { rating: 2.8,  tog: 77  },
        'Harry Dean':       { rating: 2.6,  tog: 76  },
        'Lewis Young':      { rating: 1.7,  tog: 96  },
        'Lachlan Cowan':    { rating: 1.3,  tog: 66  },
        'Brodie Kemp':      { rating: 1.2,  tog: 87  },
        "Hudson O'Keeffe":  { rating: 0.9,  tog: 66  },
        'Oliver Hollands':  { rating: -0.5, tog: 86  },
      };

      const CSV_R3 = {
        'Elijah Hollands':  { rating: 22.0, tog: 69  },
        'Mitch McGovern':   { rating: 16.6, tog: 73  },
        'Patrick Cripps':   { rating: 15.1, tog: 84  },
        'Jacob Weitering':  { rating: 13.3, tog: 93  },
        'Sam Walsh':        { rating: 12.1, tog: 77  },
        'Oliver Florent':   { rating: 11.6, tog: 87  },
        'Zac Williams':     { rating: 11.5, tog: 54  },
        'Harry Dean':       { rating: 10.0, tog: 81  },
        'Matthew Carroll':  { rating: 9.4,  tog: 78  },
        'Oliver Hollands':  { rating: 9.3,  tog: 92  },
        'Ben Ainsworth':    { rating: 9.2,  tog: 77  },
        'Lewis Young':      { rating: 8.9,  tog: 96  },
        'Harry McKay':      { rating: 8.5,  tog: 97  },
        'Lachlan Cowan':    { rating: 8.4,  tog: 89  },
        'Campbell Chesser': { rating: 8.0,  tog: 81  },
        'Talor Byrne':      { rating: 6.8,  tog: 62  },
        'Jagga Smith':      { rating: 6.2,  tog: 75  },
        'Marc Pittonet':    { rating: 4.7,  tog: 70  },
        'Will Hayward':     { rating: 4.4,  tog: 78  },
        'George Hewett':    { rating: 4.2,  tog: 85  },
        'Francis Evans':    { rating: 2.6,  tog: 68  },
        "Hudson O'Keeffe":  { rating: -0.8, tog: 44  },
        'Brodie Kemp':      { rating: -1.0, tog: 89  },
      };

      const CSV_R17 = {
        'George Hewett':    { rating: 20.2, tog: 79  },
        'Francis Evans':    { rating: 14.1, tog: 77  },
        'Patrick Cripps':   { rating: 13.0, tog: 82  },
        'Wade Derksen':     { rating: 12.0, tog: 90  },
        'Adam Cerra':       { rating: 11.6, tog: 81  },
        'Oliver Florent':   { rating: 11.6, tog: 84  },
        'Jagga Smith':      { rating: 10.4, tog: 75  },
        'Mitch McGovern':   { rating: 8.6,  tog: 82  },
        'Nic Newman':       { rating: 8.2,  tog: 94  },
        'Billy Wilson':     { rating: 7.6,  tog: 63  },
        'Harry McKay':      { rating: 7.3,  tog: 86  },
        'Oliver Hollands':  { rating: 6.7,  tog: 93  },
        'Talor Byrne':      { rating: 6.5,  tog: 57  },
        'Nick Haynes':      { rating: 6.3,  tog: 86  },
        'Lachlan Cowan':    { rating: 5.5,  tog: 86  },
        'Marc Pittonet':    { rating: 5.2,  tog: 82  },
        'Matthew Cottrell':  { rating: 4.6,  tog: 71  },
        'Ben Ainsworth':    { rating: 4.1,  tog: 76  },
        'Lewis Young':      { rating: 3.6,  tog: 42  },
        'Jack Ison':        { rating: 3.4,  tog: 63  },
        'Sam Walsh':        { rating: 3.0,  tog: 75  },
        'Brodie Kemp':      { rating: 2.7,  tog: 94  },
        'Will Hayward':     { rating: 2.2,  tog: 81  },
      };

      const CSV_R18 = {
        'Patrick Cripps': { rating: 13.1, tog: 76 },
        'Jagga Smith': { rating: 11.8, tog: 76 },
        'Adam Cerra': { rating: 11.5, tog: 81 },
        'Sam Walsh': { rating: 11, tog: 81 },
        'Will Hayward': { rating: 10.3, tog: 84 },
        'Talor Byrne': { rating: 9.7, tog: 78 },
        'Francis Evans': { rating: 9.5, tog: 85 },
        'Billy Wilson': { rating: 9.4, tog: 80 },
        'Nick Haynes': { rating: 9.4, tog: 95 },
        'Flynn Riley': { rating: 8.4, tog: 62 },
        'Jack Ison': { rating: 7.6, tog: 66 },
        'Nic Newman': { rating: 7.6, tog: 91 },
        'Mitch McGovern': { rating: 6.6, tog: 79 },
        'Oliver Florent': { rating: 6.2, tog: 80 },
        'Ben Ainsworth': { rating: 5.7, tog: 86 },
        'Lachlan Cowan': { rating: 5.3, tog: 81 },
        'Matthew Cottrell': { rating: 4.8, tog: 80 },
        'Harry McKay': { rating: 3.8, tog: 77 },
        'Brodie Kemp': { rating: 3.6, tog: 92 },
        'Harry Dean': { rating: 3.3, tog: 85 },
        'Wade Derksen': { rating: 2.9, tog: 83 },
        'Oliver Hollands': { rating: 1.9, tog: 86 },
        'George Hewett': { rating: 1.8, tog: 15 },
      };

      const CSV_R19 = {
        'Jagga Smith': { rating: 16.2, tog: 81 },
        'Sam Walsh': { rating: 15.3, tog: 79 },
        'Patrick Cripps': { rating: 15.3, tog: 85 },
        'Liam Reidy': { rating: 12.6, tog: 81 },
        'Mitch McGovern': { rating: 11.9, tog: 77 },
        'Billy Wilson': { rating: 11.8, tog: 84 },
        'Lachlan Cowan': { rating: 10.3, tog: 86 },
        'Cooper Lord': { rating: 10, tog: 80 },
        'Oliver Florent': { rating: 9.5, tog: 84 },
        'Wade Derksen': { rating: 8.6, tog: 83 },
        'Harry Dean': { rating: 8.5, tog: 80 },
        'Nic Newman': { rating: 8.2, tog: 85 },
        'Nick Haynes': { rating: 7.8, tog: 91 },
        'George Hewett': { rating: 7.1, tog: 81 },
        'Matthew Cottrell': { rating: 6.1, tog: 84 },
        'Francis Evans': { rating: 6.1, tog: 81 },
        'Talor Byrne': { rating: 5.3, tog: 80 },
        'Ben Ainsworth': { rating: 4.7, tog: 84 },
        'Brodie Kemp': { rating: 3.1, tog: 93 },
        'Adam Cerra': { rating: 1.8, tog: 36 },
        'Blake Acres': { rating: 1.6, tog: 90 },
        'Harry McKay': { rating: -1.3, tog: 8 },
        'Will Hayward': { rating: -1.8, tog: 88 },
      };

      const CSV_R20 = {
        'George Hewett': { rating: 17.4, tog: 74 },
        'Patrick Cripps': { rating: 17, tog: 85 },
        'Jagga Smith': { rating: 16.8, tog: 79 },
        'Francis Evans': { rating: 16.5, tog: 81 },
        'Sam Walsh': { rating: 15, tog: 76 },
        'Oliver Florent': { rating: 14.9, tog: 77 },
        'Talor Byrne': { rating: 14.4, tog: 72 },
        'Brodie Kemp': { rating: 10.1, tog: 93 },
        'Marc Pittonet': { rating: 9.8, tog: 73 },
        'Lewis Young': { rating: 9.4, tog: 72 },
        'Will Hayward': { rating: 8.9, tog: 87 },
        'Blake Acres': { rating: 8.4, tog: 94 },
        'Cooper Lord': { rating: 8.3, tog: 78 },
        'Wade Derksen': { rating: 7.7, tog: 81 },
        'Billy Wilson': { rating: 7.2, tog: 84 },
        'Lachlan Cowan': { rating: 6.5, tog: 82 },
        'Nick Haynes': { rating: 5.3, tog: 88 },
        'Ben Ainsworth': { rating: 4.7, tog: 81 },
        'Adam Cerra': { rating: 4.1, tog: 85 },
        'Mitch McGovern': { rating: 4, tog: 82 },
        'Harry Dean': { rating: 3.6, tog: 87 },
        'Matthew Cottrell': { rating: 1.8, tog: 80 },
        'Nic Newman': { rating: 0.9, tog: 6 },
      };

      const CSV_R21 = {
        'George Hewett': { rating: 24.6, tog: 76 },
        'Jagga Smith': { rating: 24.1, tog: 78 },
        'Oliver Florent': { rating: 17.2, tog: 85 },
        'Will Hayward': { rating: 15.6, tog: 78 },
        'Adam Cerra': { rating: 14, tog: 79 },
        'Sam Walsh': { rating: 13, tog: 78 },
        'Harry McKay': { rating: 12.5, tog: 87 },
        'Brodie Kemp': { rating: 12.5, tog: 90 },
        'Talor Byrne': { rating: 12.5, tog: 70 },
        'Lewis Young': { rating: 12.3, tog: 78 },
        'Marc Pittonet': { rating: 11.6, tog: 68 },
        'Cooper Lord': { rating: 11.2, tog: 73 },
        'Patrick Cripps': { rating: 11.2, tog: 74 },
        'Wade Derksen': { rating: 10.8, tog: 85 },
        'Mitch McGovern': { rating: 10.2, tog: 77 },
        'Francis Evans': { rating: 9.7, tog: 77 },
        'Matthew Cottrell': { rating: 9.2, tog: 77 },
        'Billy Wilson': { rating: 8, tog: 78 },
        'Lachlan Cowan': { rating: 6.9, tog: 80 },
        'Nick Haynes': { rating: 6, tog: 67 },
        'Harry Dean': { rating: 4.9, tog: 89 },
        'Blake Acres': { rating: 4.3, tog: 82 },
        'Ben Ainsworth': { rating: 4.3, tog: 76 },
      };

      const CSV_R22 = {
        'Oliver Florent': { rating: 18.4, tog: 87 },
        'Francis Evans': { rating: 18.1, tog: 82 },
        'Marc Pittonet': { rating: 18.1, tog: 71 },
        'Harry McKay': { rating: 12.8, tog: 84 },
        'Sam Walsh': { rating: 12.6, tog: 80 },
        'Talor Byrne': { rating: 10.7, tog: 73 },
        'Adam Cerra': { rating: 10.6, tog: 78 },
        'Ben Ainsworth': { rating: 10.6, tog: 74 },
        'Harry Dean': { rating: 9.7, tog: 78 },
        'Wade Derksen': { rating: 9.5, tog: 82 },
        'George Hewett': { rating: 8.7, tog: 78 },
        'Patrick Cripps': { rating: 8.7, tog: 78 },
        'Lachlan Cowan': { rating: 8.5, tog: 81 },
        'Brodie Kemp': { rating: 8.4, tog: 82 },
        'Nick Haynes': { rating: 8.2, tog: 91 },
        'Matthew Cottrell': { rating: 8, tog: 80 },
        'Billy Wilson': { rating: 7.9, tog: 79 },
        'Cooper Lord': { rating: 7.9, tog: 70 },
        'Blake Acres': { rating: 6.7, tog: 78 },
        'Will Hayward': { rating: 6.4, tog: 79 },
        'Mitch McGovern': { rating: 1.7, tog: 78 },
        'Jagga Smith': { rating: 1.1, tog: 68 },
        'Lewis Young': { rating: 0.3, tog: 70 },
      };

      const CSV_R23 = {
        'Blake Acres': { rating: 17.5, tog: 85 },
        'Patrick Cripps': { rating: 16.6, tog: 76 },
        'Oliver Florent': { rating: 16.4, tog: 80 },
        'Sam Walsh': { rating: 16.3, tog: 77 },
        'Marc Pittonet': { rating: 15.4, tog: 71 },
        'Harry McKay': { rating: 14.3, tog: 80 },
        'Nick Haynes': { rating: 13.5, tog: 82 },
        'Francis Evans': { rating: 12.8, tog: 79 },
        'Matthew Cottrell': { rating: 11.3, tog: 80 },
        'Billy Wilson': { rating: 11.3, tog: 75 },
        'George Hewett': { rating: 9.4, tog: 77 },
        'Cooper Lord': { rating: 8.7, tog: 82 },
        'Adam Cerra': { rating: 7.6, tog: 85 },
        'Jagga Smith': { rating: 7, tog: 75 },
        'Will Hayward': { rating: 7, tog: 51 },
        'Harry Dean': { rating: 6.8, tog: 80 },
        'Jacob Weitering': { rating: 5.5, tog: 86 },
        'Brodie Kemp': { rating: 5.3, tog: 95 },
        'Wade Derksen': { rating: 5, tog: 69 },
        'Lachlan Cowan': { rating: 3.3, tog: 88 },
        'Talor Byrne': { rating: 2.3, tog: 77 },
        'Ben Ainsworth': { rating: 0.6, tog: 78 },
        'Mitch McGovern': { rating: 0.3, tog: 72 },
      };

      const CSV_R24 = {
        'Ben Ainsworth': { rating: 19, tog: 78 },
        'Sam Walsh': { rating: 18.8, tog: 75 },
        'Francis Evans': { rating: 18.3, tog: 74 },
        'Jagga Smith': { rating: 16.7, tog: 74 },
        'Marc Pittonet': { rating: 15.3, tog: 74 },
        'George Hewett': { rating: 15, tog: 73 },
        'Brodie Kemp': { rating: 14.6, tog: 91 },
        'Patrick Cripps': { rating: 13.5, tog: 78 },
        'Oliver Florent': { rating: 12.7, tog: 76 },
        'Blake Acres': { rating: 11.1, tog: 74 },
        'Matthew Cottrell': { rating: 8.3, tog: 81 },
        'Lachlan Cowan': { rating: 8.3, tog: 81 },
        'Adam Cerra': { rating: 5.5, tog: 87 },
        'Jacob Weitering': { rating: 5.5, tog: 64 },
        'Talor Byrne': { rating: 5.4, tog: 73 },
        'Harry McKay': { rating: 4.9, tog: 86 },
        'Billy Wilson': { rating: 4.3, tog: 79 },
        'Harry Dean': { rating: 4, tog: 86 },
        'Lewis Young': { rating: 3.8, tog: 67 },
        'Wade Derksen': { rating: 2.9, tog: 83 },
        'Cooper Lord': { rating: 2.3, tog: 82 },
        'Oliver Hollands': { rating: 2.1, tog: 85 },
        'Mitch McGovern': { rating: 1.3, tog: 77 },
      };

      const CSV_R25 = {
        'Jagga Smith': { rating: 19.9, tog: 73 },
        'Jacob Weitering': { rating: 17.5, tog: 90 },
        'Ben Ainsworth': { rating: 16.7, tog: 85 },
        'Sam Walsh': { rating: 14.5, tog: 80 },
        'Harry Dean': { rating: 14.4, tog: 85 },
        'Nick Haynes': { rating: 12.6, tog: 76 },
        'Oliver Florent': { rating: 11.9, tog: 79 },
        'Harry McKay': { rating: 10.8, tog: 94 },
        'Oliver Hollands': { rating: 9.9, tog: 82 },
        'Marc Pittonet': { rating: 9.8, tog: 78 },
        'Cooper Lord': { rating: 8.1, tog: 84 },
        'Patrick Cripps': { rating: 7.9, tog: 79 },
        'Matthew Cottrell': { rating: 6.7, tog: 72 },
        'Francis Evans': { rating: 6.1, tog: 73 },
        'Billy Wilson': { rating: 5, tog: 79 },
        'Adam Cerra': { rating: 4.8, tog: 85 },
        'Lewis Young': { rating: 4.6, tog: 59 },
        'George Hewett': { rating: 4.4, tog: 72 },
        'Lachlan Cowan': { rating: 3.5, tog: 85 },
        'Brodie Kemp': { rating: 2.9, tog: 86 },
        'Mitch McGovern': { rating: 1.3, tog: 69 },
        'Talor Byrne': { rating: 0.4, tog: 59 },
        'Blake Acres': { rating: -0.3, tog: 73 },
      };

      const CSV_R26 = {
        'Francis Evans': { rating: 15.9, tog: 82 },
        'Patrick Cripps': { rating: 15.5, tog: 81 },
        'Oliver Florent': { rating: 14.5, tog: 83 },
        'Marc Pittonet': { rating: 14.4, tog: 72 },
        'Adam Cerra': { rating: 12.5, tog: 82 },
        'Billy Wilson': { rating: 12.1, tog: 84 },
        'Sam Walsh': { rating: 11.3, tog: 78 },
        'Lachlan Cowan': { rating: 10.1, tog: 95 },
        'George Hewett': { rating: 9.8, tog: 76 },
        'Jacob Weitering': { rating: 9.8, tog: 83 },
        'Harry McKay': { rating: 9, tog: 85 },
        'Ben Ainsworth': { rating: 7.5, tog: 74 },
        'Matthew Cottrell': { rating: 6.5, tog: 78 },
        'Wade Derksen': { rating: 6.4, tog: 84 },
        'Oliver Hollands': { rating: 6.1, tog: 76 },
        'Jagga Smith': { rating: 6, tog: 74 },
        'Cooper Lord': { rating: 5.5, tog: 75 },
        'Blake Acres': { rating: 4.9, tog: 76 },
        'Talor Byrne': { rating: 3.5, tog: 70 },
        'Harry Dean': { rating: 2.4, tog: 65 },
        'Brodie Kemp': { rating: 0.9, tog: 88 },
        'Mitch McGovern': { rating: -0.1, tog: 74 },
        'Lewis Young': { rating: -0.3, tog: 67 },
      };

      const CSV_R16 = {
        'Sam Walsh':        { rating: 18.0, tog: 76  },
        'George Hewett':    { rating: 17.9, tog: 73  },
        'Jagga Smith':      { rating: 17.6, tog: 75  },
        'Marc Pittonet':    { rating: 17.3, tog: 72  },
        'Will Hayward':     { rating: 15.1, tog: 80  },
        'Francis Evans':    { rating: 14.8, tog: 75  },
        'Talor Byrne':      { rating: 14.7, tog: 70  },
        'Patrick Cripps':   { rating: 12.7, tog: 80  },
        'Lachlan Cowan':    { rating: 12.1, tog: 85  },
        'Harry McKay':      { rating: 11.5, tog: 73  },
        'Nick Haynes':      { rating: 10.6, tog: 81  },
        'Oliver Florent':   { rating: 9.8,  tog: 81  },
        'Ben Ainsworth':    { rating: 9.4,  tog: 80  },
        'Nic Newman':       { rating: 7.9,  tog: 81  },
        'Matthew Cottrell':  { rating: 7.2,  tog: 84  },
        'Jack Ison':        { rating: 7.0,  tog: 73  },
        'Mitch McGovern':   { rating: 6.9,  tog: 75  },
        'Harry Dean':       { rating: 6.7,  tog: 89  },
        'Adam Cerra':       { rating: 6.6,  tog: 67  },
        'Wade Derksen':     { rating: 6.2,  tog: 77  },
        'Brodie Kemp':      { rating: 4.3,  tog: 87  },
        'Billy Wilson':     { rating: 4.2,  tog: 79  },
        'Blake Acres':      { rating: 2.1,  tog: 87  },
      };

      const CSV_R15 = {
        'Patrick Cripps':   { rating: 18.7, tog: 81  },
        'George Hewett':    { rating: 18.1, tog: 76  },
        'Sam Walsh':        { rating: 15.1, tog: 81  },
        'Jagga Smith':      { rating: 14.0, tog: 72  },
        'Matthew Cottrell':  { rating: 13.6, tog: 83  },
        'Adam Cerra':       { rating: 12.0, tog: 74  },
        'Francis Evans':    { rating: 11.6, tog: 75  },
        'Will Hayward':     { rating: 11.5, tog: 78  },
        'Nic Newman':       { rating: 10.9, tog: 82  },
        'Mitch McGovern':   { rating: 10.0, tog: 78  },
        'Nick Haynes':      { rating: 9.3,  tog: 87  },
        'Harry McKay':      { rating: 9.1,  tog: 84  },
        'Marc Pittonet':    { rating: 8.5,  tog: 71  },
        'Lachlan Cowan':    { rating: 8.3,  tog: 77  },
        'Blake Acres':      { rating: 7.3,  tog: 86  },
        'Ben Ainsworth':    { rating: 6.5,  tog: 76  },
        'Harry Dean':       { rating: 6.0,  tog: 87  },
        'Wade Derksen':     { rating: 5.8,  tog: 81  },
        'Brodie Kemp':      { rating: 5.1,  tog: 88  },
        'Oliver Florent':   { rating: 4.4,  tog: 80  },
        'Billy Wilson':     { rating: 4.3,  tog: 75  },
        'Talor Byrne':      { rating: 0.3,  tog: 61  },
        'Jack Ison':        { rating: -0.2, tog: 64  },
      };

      const CSV_R13 = {
        'George Hewett':    { rating: 15.5, tog: 78  },
        'Harry McKay':      { rating: 14.5, tog: 83  },
        'Blake Acres':      { rating: 13.3, tog: 87  },
        'Oliver Florent':   { rating: 12.0, tog: 78  },
        'Nic Newman':       { rating: 11.6, tog: 80  },
        'Harry Dean':       { rating: 11.5, tog: 90  },
        'Adam Cerra':       { rating: 9.5,  tog: 73  },
        'Ben Ainsworth':    { rating: 9.2,  tog: 76  },
        'Nick Haynes':      { rating: 9.1,  tog: 92  },
        'Billy Wilson':     { rating: 8.5,  tog: 76  },
        'Marc Pittonet':    { rating: 8.3,  tog: 71  },
        'Brodie Kemp':      { rating: 7.7,  tog: 90  },
        'Flynn Young':      { rating: 7.4,  tog: 71  },
        'Jagga Smith':      { rating: 7.4,  tog: 72  },
        'Sam Walsh':        { rating: 7.0,  tog: 76  },
        'Lachlan Cowan':    { rating: 7.0,  tog: 78  },
        'Will Hayward':     { rating: 6.0,  tog: 79  },
        'Patrick Cripps':   { rating: 5.9,  tog: 86  },
        'Wade Derksen':     { rating: 5.6,  tog: 85  },
        'Francis Evans':    { rating: 5.3,  tog: 73  },
        'Mitch McGovern':   { rating: 4.6,  tog: 78  },
        'Talor Byrne':      { rating: 3.1,  tog: 59  },
        'Jack Ison':        { rating: 1.0,  tog: 67  },
      };

      const CSV_R12 = {
        'Patrick Cripps':   { rating: 21.2, tog: 84  },
        'Marc Pittonet':    { rating: 13.3, tog: 65  },
        'Jagga Smith':      { rating: 13.0, tog: 75  },
        'Will Hayward':     { rating: 10.8, tog: 74  },
        'Flynn Young':      { rating: 10.2, tog: 75  },
        'Harry Dean':       { rating: 10.0, tog: 80  },
        'Brodie Kemp':      { rating: 9.5,  tog: 84  },
        'George Hewett':    { rating: 9.5,  tog: 72  },
        'Nick Haynes':      { rating: 9.1,  tog: 97  },
        'Jacob Weitering':  { rating: 9.0,  tog: 100 },
        'Talor Byrne':      { rating: 8.9,  tog: 66  },
        'Lachlan Cowan':    { rating: 8.8,  tog: 93  },
        'Francis Evans':    { rating: 8.6,  tog: 70  },
        'Adam Cerra':       { rating: 8.3,  tog: 74  },
        'Harry McKay':      { rating: 8.1,  tog: 81  },
        'Billy Wilson':     { rating: 7.0,  tog: 71  },
        'Jack Ison':        { rating: 6.9,  tog: 75  },
        'Nic Newman':       { rating: 6.9,  tog: 79  },
        'Sam Walsh':        { rating: 6.5,  tog: 79  },
        'Oliver Florent':   { rating: 6.5,  tog: 77  },
        'Blake Acres':      { rating: 3.6,  tog: 74  },
        'Mitch McGovern':   { rating: 2.4,  tog: 76  },
        'Ben Ainsworth':    { rating: 0.6,  tog: 79  },
      };

      const CSV_R11 = {
        'Will Hayward':     { rating: 21.1, tog: 85  },
        'George Hewett':    { rating: 17.2, tog: 71  },
        'Sam Walsh':        { rating: 13.7, tog: 75  },
        'Brodie Kemp':      { rating: 13.2, tog: 91  },
        'Jagga Smith':      { rating: 13.1, tog: 78  },
        'Francis Evans':    { rating: 11.9, tog: 84  },
        'Oliver Florent':   { rating: 10.8, tog: 83  },
        'Ben Ainsworth':    { rating: 10.6, tog: 75  },
        'Nic Newman':       { rating: 10.2, tog: 86  },
        'Nick Haynes':      { rating: 9.6,  tog: 89  },
        'Patrick Cripps':   { rating: 9.6,  tog: 85  },
        'Harry McKay':      { rating: 9.4,  tog: 84  },
        'Lachlan Cowan':    { rating: 9.0,  tog: 83  },
        'Billy Wilson':     { rating: 8.7,  tog: 80  },
        'Harry Dean':       { rating: 8.5,  tog: 81  },
        'Marc Pittonet':    { rating: 6.7,  tog: 77  },
        'Adam Cerra':       { rating: 6.5,  tog: 81  },
        'Wade Derksen':     { rating: 5.4,  tog: 89  },
        'Mitch McGovern':   { rating: 4.2,  tog: 79  },
        'Jack Ison':        { rating: 3.7,  tog: 75  },
        'Matthew Carroll':  { rating: 0.2,  tog: 4   },
        'Flynn Young':      { rating: 0.2,  tog: 80  },
        'Talor Byrne':      { rating: -0.9, tog: 83  },
      };

      const CSV_R10 = {
        'Oliver Florent':   { rating: 15.8, tog: 95  },
        'Matthew Carroll':  { rating: 14.8, tog: 75  },
        'Marc Pittonet':    { rating: 14.7, tog: 68  },
        'Patrick Cripps':   { rating: 14.1, tog: 78  },
        'Brodie Kemp':      { rating: 9.6,  tog: 85  },
        'Nic Newman':       { rating: 8.1,  tog: 89  },
        'Jack Ison':        { rating: 8.0,  tog: 79  },
        'Ben Ainsworth':    { rating: 7.9,  tog: 80  },
        'Zac Williams':     { rating: 7.8,  tog: 75  },
        'Harry McKay':      { rating: 7.6,  tog: 82  },
        'Lachlan Cowan':    { rating: 7.5,  tog: 85  },
        'Oliver Hollands':  { rating: 7.1,  tog: 80  },
        'Francis Evans':    { rating: 6.3,  tog: 77  },
        'Jagga Smith':      { rating: 6.2,  tog: 81  },
        'Billy Wilson':     { rating: 5.8,  tog: 72  },
        'Nick Haynes':      { rating: 5.6,  tog: 70  },
        'Adam Cerra':       { rating: 5.3,  tog: 71  },
        'Sam Walsh':        { rating: 5.2,  tog: 82  },
        'Jacob Weitering':  { rating: 4.4,  tog: 86  },
        'George Hewett':    { rating: 4.3,  tog: 66  },
        'Harry Dean':       { rating: 3.9,  tog: 71  },
        'Will Hayward':     { rating: 1.5,  tog: 81  },
        'Mitch McGovern':   { rating: 0.8,  tog: 72  },
      };

      const CSV_R9 = {
        'Patrick Cripps':   { rating: 23.8, tog: 86  },
        'Harry McKay':      { rating: 17.9, tog: 82  },
        'Will Hayward':     { rating: 14.9, tog: 84  },
        'George Hewett':    { rating: 14.5, tog: 75  },
        'Jagga Smith':      { rating: 13.3, tog: 83  },
        'Sam Walsh':        { rating: 13.0, tog: 81  },
        'Oliver Hollands':  { rating: 11.7, tog: 84  },
        'Nic Newman':       { rating: 11.6, tog: 86  },
        'Mitch McGovern':   { rating: 10.9, tog: 86  },
        'Adam Cerra':       { rating: 9.5,  tog: 76  },
        'Ben Ainsworth':    { rating: 9.4,  tog: 79  },
        'Jacob Weitering':  { rating: 7.5,  tog: 100 },
        'Harry Dean':       { rating: 7.3,  tog: 75  },
        'Zac Williams':     { rating: 7.2,  tog: 65  },
        'Nick Haynes':      { rating: 6.6,  tog: 80  },
        'Lachlan Cowan':    { rating: 6.4,  tog: 78  },
        'Oliver Florent':   { rating: 5.5,  tog: 73  },
        'Matthew Carroll':  { rating: 5.4,  tog: 66  },
        'Billy Wilson':     { rating: 5.3,  tog: 49  },
        'Francis Evans':    { rating: 5.2,  tog: 76  },
        'Adam Saad':        { rating: 4.8,  tog: 82  },
        'Marc Pittonet':    { rating: 2.4,  tog: 74  },
        'Brodie Kemp':      { rating: -4.8, tog: 80  },
      };

      const CSV_R8 = {
        'Adam Saad':        { rating: 17.1, tog: 79  },
        'Ben Ainsworth':    { rating: 13.9, tog: 82  },
        'Nic Newman':       { rating: 12.0, tog: 86  },
        'Oliver Florent':   { rating: 10.1, tog: 89  },
        'Francis Evans':    { rating: 9.8,  tog: 75  },
        'Matthew Carroll':  { rating: 9.5,  tog: 75  },
        'Mitch McGovern':   { rating: 9.5,  tog: 76  },
        'Nick Haynes':      { rating: 8.9,  tog: 89  },
        'Zac Williams':     { rating: 7.1,  tog: 80  },
        'Adam Cerra':       { rating: 6.9,  tog: 67  },
        'Jagga Smith':      { rating: 6.8,  tog: 75  },
        'Oliver Hollands':  { rating: 6.7,  tog: 81  },
        'Sam Walsh':        { rating: 6.5,  tog: 76  },
        'Brodie Kemp':      { rating: 6.0,  tog: 93  },
        'Liam Reidy':       { rating: 6.0,  tog: 50  },
        'Will Hayward':     { rating: 6.0,  tog: 81  },
        'Jacob Weitering':  { rating: 5.9,  tog: 93  },
        'Matthew Cottrell':  { rating: 5.3,  tog: 85  },
        'Lachlan Cowan':    { rating: 5.3,  tog: 72  },
        'Patrick Cripps':   { rating: 5.3,  tog: 80  },
        'Harry McKay':      { rating: 4.3,  tog: 97  },
        'Marc Pittonet':    { rating: 3.4,  tog: 54  },
        'Harry Dean':       { rating: 2.6,  tog: 65  },
      };

      const CSV_R7 = {
        'Sam Walsh':        { rating: 19.0, tog: 81  },
        'Liam Reidy':       { rating: 16.3, tog: 79  },
        'Patrick Cripps':   { rating: 16.2, tog: 77  },
        'Jacob Weitering':  { rating: 14.5, tog: 94  },
        'Oliver Florent':   { rating: 13.0, tog: 80  },
        'Nick Haynes':      { rating: 11.5, tog: 92  },
        'Mitch McGovern':   { rating: 10.8, tog: 77  },
        'Nic Newman':       { rating: 10.1, tog: 83  },
        'Zac Williams':     { rating: 9.9,  tog: 76  },
        'Jagga Smith':      { rating: 8.8,  tog: 76  },
        'Lewis Young':      { rating: 8.7,  tog: 79  },
        'Cooper Lord':      { rating: 7.8,  tog: 65  },
        'Adam Cerra':       { rating: 7.5,  tog: 77  },
        'Brodie Kemp':      { rating: 7.2,  tog: 91  },
        'Matthew Cottrell':  { rating: 6.9,  tog: 73  },
        'Matthew Carroll':  { rating: 6.6,  tog: 85  },
        'Ben Ainsworth':    { rating: 5.2,  tog: 78  },
        'Lachlan Cowan':    { rating: 4.9,  tog: 71  },
        'Harry Dean':       { rating: 4.7,  tog: 72  },
        'Ashton Moir':      { rating: 4.5,  tog: 69  },
        'Francis Evans':    { rating: 3.8,  tog: 79  },
        'Will Hayward':     { rating: 2.9,  tog: 78  },
        'Talor Byrne':      { rating: 2.0,  tog: 67  },
      };

      const CSV_R6 = {
        'Oliver Florent':   { rating: 17.9, tog: 87  },
        'Zac Williams':     { rating: 17.3, tog: 73  },
        'Will Hayward':     { rating: 15.5, tog: 75  },
        'Marc Pittonet':    { rating: 14.8, tog: 75  },
        'Matthew Carroll':  { rating: 13.9, tog: 87  },
        'Sam Walsh':        { rating: 12.8, tog: 84  },
        'Patrick Cripps':   { rating: 12.5, tog: 81  },
        'Jacob Weitering':  { rating: 12.5, tog: 96  },
        'Harry Dean':       { rating: 10.2, tog: 79  },
        'Lachlan Cowan':    { rating: 9.3,  tog: 72  },
        'Ben Ainsworth':    { rating: 9.0,  tog: 85  },
        'Jagga Smith':      { rating: 8.7,  tog: 64  },
        'Mitch McGovern':   { rating: 8.2,  tog: 75  },
        'Nic Newman':       { rating: 8.1,  tog: 79  },
        'Francis Evans':    { rating: 7.9,  tog: 74  },
        'Adam Cerra':       { rating: 7.8,  tog: 72  },
        'Brodie Kemp':      { rating: 7.2,  tog: 92  },
        'Oliver Hollands':  { rating: 5.6,  tog: 92  },
        'Lewis Young':      { rating: 4.9,  tog: 64  },
        'Nick Haynes':      { rating: 3.4,  tog: 91  },
        'Talor Byrne':      { rating: 2.2,  tog: 69  },
        'Harry McKay':      { rating: -0.1, tog: 75  },
        'Elijah Hollands':  { rating: -0.2, tog: 60  },
      };

      const CSV_R5 = {
        'Sam Walsh':        { rating: 19.9, tog: 78  },
        'Oliver Florent':   { rating: 17.9, tog: 87  },
        'Zac Williams':     { rating: 13.9, tog: 72  },
        'Marc Pittonet':    { rating: 12.1, tog: 73  },
        'Ben Ainsworth':    { rating: 11.7, tog: 76  },
        'Nick Haynes':      { rating: 11.6, tog: 85  },
        'Lewis Young':      { rating: 11.4, tog: 97  },
        'Francis Evans':    { rating: 10.2, tog: 74  },
        'Mitch McGovern':   { rating: 9.9,  tog: 78  },
        'Adam Cerra':       { rating: 9.8,  tog: 77  },
        'Brodie Kemp':      { rating: 9.3,  tog: 74  },
        'Matthew Carroll':  { rating: 9.2,  tog: 79  },
        'Elijah Hollands':  { rating: 8.6,  tog: 80  },
        'Jordan Boyd':      { rating: 8.5,  tog: 70  },
        'Nic Newman':       { rating: 7.9,  tog: 79  },
        'Patrick Cripps':   { rating: 7.8,  tog: 80  },
        'Jagga Smith':      { rating: 7.5,  tog: 72  },
        'Hudson O\'Keeffe': { rating: 7.4,  tog: 32  },
        'Talor Byrne':      { rating: 6.7,  tog: 73  },
        'Lachlan Cowan':    { rating: 4.1,  tog: 92  },
        'Wade Derksen':     { rating: 2.3,  tog: 90  },
        'Harry McKay':      { rating: 2.0,  tog: 95  },
        'Oliver Hollands':  { rating: 0.0,  tog: 87  },
      };

      const CSV_R4 = {
        'Marc Pittonet':    { rating: 20.5, tog: 76  },
        'Patrick Cripps':   { rating: 15.2, tog: 82  },
        'Sam Walsh':        { rating: 12.3, tog: 77  },
        'Matthew Carroll':  { rating: 12.2, tog: 75  },
        'Nic Newman':       { rating: 11.5, tog: 78  },
        'Wade Derksen':     { rating: 10.3, tog: 83  },
        'Jagga Smith':      { rating: 10.2, tog: 81  },
        'Elijah Hollands':  { rating: 10.1, tog: 84  },
        'Mitch McGovern':   { rating: 9.8,  tog: 77  },
        'Harry McKay':      { rating: 9.3,  tog: 95  },
        'Jacob Weitering':  { rating: 7.6,  tog: 67  },
        'George Hewett':    { rating: 7.2,  tog: 77  },
        'Jordan Boyd':      { rating: 7.1,  tog: 76  },
        'Oliver Florent':   { rating: 7.1,  tog: 86  },
        'Brodie Kemp':      { rating: 6.6,  tog: 75  },
        'Lachlan Cowan':    { rating: 6.4,  tog: 76  },
        'Adam Cerra':       { rating: 5.5,  tog: 70  },
        'Lewis Young':      { rating: 4.5,  tog: 78  },
        'Oliver Hollands':  { rating: 4.1,  tog: 89  },
        'Talor Byrne':      { rating: 3.2,  tog: 62  },
        'Ben Ainsworth':    { rating: 3.1,  tog: 82  },
        'Francis Evans':    { rating: 1.4,  tog: 79  },
        'Will Hayward':     { rating: -1.3, tog: 75  },
      };

      const buildSeedRatings = () => {
        const orRatings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_OR[p.name];
          if (data) orRatings[p.id] = data;
        });
        const r1Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R1[p.name];
          if (data) r1Ratings[p.id] = data;
        });
        const r3Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R3[p.name];
          if (data) r3Ratings[p.id] = data;
        });
        const r4Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R4[p.name];
          if (data) r4Ratings[p.id] = data;
        });
        const r5Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R5[p.name];
          if (data) r5Ratings[p.id] = data;
        });
        const r6Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R6[p.name];
          if (data) r6Ratings[p.id] = data;
        });
        const r7Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R7[p.name];
          if (data) r7Ratings[p.id] = data;
        });
        const r8Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R8[p.name];
          if (data) r8Ratings[p.id] = data;
        });
        const r9Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R9[p.name];
          if (data) r9Ratings[p.id] = data;
        });
        const r10Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R10[p.name];
          if (data) r10Ratings[p.id] = data;
        });
        const r11Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R11[p.name];
          if (data) r11Ratings[p.id] = data;
        });
        const r12Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R12[p.name];
          if (data) r12Ratings[p.id] = data;
        });
        const r13Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R13[p.name];
          if (data) r13Ratings[p.id] = data;
        });
        const r15Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R15[p.name];
          if (data) r15Ratings[p.id] = data;
        });
        const r16Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R16[p.name];
          if (data) r16Ratings[p.id] = data;
        });
        const r17Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R17[p.name];
          if (data) r17Ratings[p.id] = data;
        });
        const r18Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R18[p.name];
          if (data) r18Ratings[p.id] = data;
        });
        const r19Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R19[p.name];
          if (data) r19Ratings[p.id] = data;
        });
        const r20Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R20[p.name];
          if (data) r20Ratings[p.id] = data;
        });
        const r21Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R21[p.name];
          if (data) r21Ratings[p.id] = data;
        });
        const r22Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R22[p.name];
          if (data) r22Ratings[p.id] = data;
        });
        const r23Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R23[p.name];
          if (data) r23Ratings[p.id] = data;
        });
        const r24Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R24[p.name];
          if (data) r24Ratings[p.id] = data;
        });
        const r25Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R25[p.name];
          if (data) r25Ratings[p.id] = data;
        });
        const r26Ratings = {};
        CARLTON_PLAYERS.forEach(p => {
          const data = CSV_R26[p.name];
          if (data) r26Ratings[p.id] = data;
        });
        return { OR: orRatings, R1: r1Ratings, R3: r3Ratings, R4: r4Ratings, R5: r5Ratings, R6: r6Ratings, R7: r7Ratings, R8: r8Ratings, R9: r9Ratings, R10: r10Ratings, R11: r11Ratings, R12: r12Ratings, R13: r13Ratings, R15: r15Ratings, R16: r16Ratings, R17: r17Ratings, R18: r18Ratings, R19: r19Ratings, R20: r20Ratings, R21: r21Ratings, R22: r22Ratings, R23: r23Ratings, R24: r24Ratings, R25: r25Ratings, R26: r26Ratings };
      };

// ------------------- 2026 results + Squiggle name map -------------------
    // 2026 results (source: api.squiggle.com.au, fetched 2026-07-06).
    // "Sync results" in the fixture tab refreshes these into localStorage.
    const RESULTS_2026 = {
      OR:  { for: 69,  against: 132, result: 'L' },
      R1:  { for: 75,  against: 71,  result: 'W' },
      R3:  { for: 77,  against: 100, result: 'L' },
      R4:  { for: 86,  against: 96,  result: 'L' },
      R5:  { for: 86,  against: 114, result: 'L' },
      R6:  { for: 83,  against: 88,  result: 'L' },
      R7:  { for: 89,  against: 103, result: 'L' },
      R8:  { for: 69,  against: 108, result: 'L' },
      R9:  { for: 89,  against: 100, result: 'L' },
      R10: { for: 74,  against: 62,  result: 'W' },
      R11: { for: 92,  against: 58,  result: 'W' },
      R12: { for: 88,  against: 84,  result: 'W' },
      R13: { for: 72,  against: 67,  result: 'W' },
      R15: { for: 88,  against: 65,  result: 'W' },
      R16: { for: 117, against: 64,  result: 'W' },
      R17: { for: 74,  against: 72,  result: 'W' },
      R18: { for: 39,  against: 103, result: 'L' },
      R19: { for: 69,  against: 90,  result: 'L' },
      R20: { for: 110, against: 97,  result: 'W' },
      R21: { for: 154, against: 78,  result: 'W' },
      R22: { for: 106, against: 62,  result: 'W' },
      R23: { for: 82,  against: 82,  result: 'D' },
      R24: { for: 119, against: 82,  result: 'W' },
      R25: { for: 74,  against: 55,  result: 'W' },
      R26: { for: 74,  against: 107, result: 'L' },
    };

    // Squiggle team name -> board opponent name
    const SQUIGGLE_NAMES = {
      'Greater Western Sydney': 'GWS',
      'Brisbane Lions': 'Brisbane',
    };

// =====================================================================
// 2027 SEASON
// =====================================================================
// List changes since the end of 2026 (as at 30 Nov 2026, after the drafts).
// Sources: carltonfc.com.au list-change and draft announcements, AFL.com.au "Ins and outs"
// (Nov 2026), Zero Hanger (Saad, 5 Oct), Carlton trade hub (Amartey, O'Keeffe, Riley, Whitfield),
// AFL squad API (Parker). Jumper numbers: carltonfc.com.au (29 and 30 Nov). Leach: carltonfc.com.au
// (26 Nov; height 200cm), birthdate from Rookie Me Central. Draftee heights and birthdates: draftguru.com.au (25 Nov), until the
// AFL squad API (compSeason 102) lists them.
// To add a move: put the player's exact 2026 name in `out`, or add a full
// player record to `in`. The 2027 list below is derived automatically.
    const LIST_CHANGES_2027 = {
      asAt: '30 Nov 2026',
      out: [
        { name: 'Zac Williams',     how: 'Retired', date: '8 Nov', note: 'Delisted 9 Sep, then retired' },
        { name: 'Jordan Boyd',      how: 'Delisted', date: '9 Sep' },
        { name: 'Lachie Fogarty',   how: 'Delisted', date: '9 Sep' },
        { name: 'Lewis Young',      how: 'Delisted', date: '9 Sep' },
        { name: 'Elijah Hollands',  how: 'Delisted', date: '9 Sep', note: 'Stepping away from AFL in 2027' },
        { name: 'Flynn Young',      how: 'Delisted', date: '9 Sep' },
        { name: 'Harry Charleson',  how: 'Delisted', date: '9 Sep' },
        { name: 'Matt Duffy',       how: 'Departed', date: 'Aug',    note: 'Returned home to Ireland' },
        { name: 'Ben Camporeale',   how: 'Delisted', date: '10 Sep', note: 'Not re-drafted' },
        { name: 'Lucas Camporeale', how: 'Delisted', date: '10 Sep', note: 'Not re-drafted' },
        { name: 'Adam Saad',        how: 'Not offered a contract', date: '5 Oct' },
        { name: "Hudson O'Keeffe",  how: 'Traded', date: 'Oct', note: 'To Western Bulldogs (five-team trade, future pick back)' },
        { name: 'Flynn Riley',      how: 'Traded', date: 'Oct', note: 'To Collingwood (requested move); Carlton received a draft pick' },
      ],
      in: [
        { id: 101, number: 20, name: 'Joel Amartey', height: 195, dob: '1999-09-02', position: 'FWD', recruit: true, aflId: 'CD_I1008091',
          how: 'Free agency', from: 'Sydney', note: 'Key forward; Sydney got compensation pick 36' },
        { id: 102, number: 21, name: 'Lachie Whitfield', height: 185, dob: '1994-07-18', position: 'DEF', recruit: true, aflId: 'CD_I294305',
          how: 'Trade', from: 'GWS', note: 'Carlton gave picks 25, 26 + 2028 3rd round; got picks 31 and 50' },
        { id: 103, number: 6, name: 'Wil Parker', height: 180, dob: '2002-05-29', position: 'DEF', recruit: true, aflId: 'CD_I1012873',
          how: 'Delisted free agency', from: 'Collingwood', note: 'Former cricketer; 14 games for the Pies' },
        { id: 104, number: 1, name: 'Cody Walker', height: 186, dob: '2008-01-26', position: 'MID', recruit: true, aflId: null,
          how: 'Draft pick 3 (father-son)', from: 'Bendigo Pioneers', note: 'Son of Andrew Walker; Carlton matched Richmond’s bid' },
        { id: 105, number: 16, name: 'Harvey Spawton-Guy', height: 195, dob: '2008-09-08', position: 'FWD', recruit: true, aflId: null,
          how: 'Draft pick 32', from: 'West Perth', note: 'Key forward' },
        { id: 106, number: 28, name: 'Jackson Watkins', height: 186, dob: '2008-10-04', position: 'FWD', recruit: true, aflId: null,
          how: 'Draft pick 37', from: 'Calder Cannons', note: 'Medium forward' },
        { id: 107, number: 33, name: 'Ethan Herbert', height: 201, dob: '2008-11-01', position: 'RUCK', recruit: true, aflId: null,
          how: 'Draft pick 46', from: 'North Adelaide', note: 'Ruck; pick 46 came from a live trade' },
        { id: 108, number: 32, name: 'Marcus Prasad', height: 168, dob: '2008-03-23', position: 'FWD', recruit: true, aflId: null,
          how: 'Rookie draft pick 8', from: 'Dandenong Stingrays', note: 'Small forward' },
        { id: 109, number: 37, name: 'Jai Leach', height: 200, dob: '2007-11-24', position: 'FWD', recruit: true, aflId: null,
          how: 'Category B First Nations rookie', from: 'Oakleigh Chargers', note: 'Forward/ruck; first AFL player from the Eddie Betts Foundation' },
      ],
      // Players who stayed but changed jumper for 2027 (2026 pages keep the old number)
      renumbered: [
        { name: 'Matthew Carroll', from: 32, number: 8, date: '29 Nov', note: 'Favourite player growing up: Matthew Kreuzer' },
      ],
      pending: [],
    };

    // New players have no AFL headshot in Carlton colours yet, so these are the club's own announcement
    // pictures (carltonfc.com.au, by player id; all served at 1064x600) cropped to the face: cx = face
    // centre across the picture, top = top of the square, size = side of the square as a share of the height.
    // Replace with headshots once the club's player pages have them.
    const CLUB_PHOTO = (path) => `https://resources.carltonfc.com.au/photo-resources/2026/${path}?width=1064&height=600`;
    const RECRUIT_PHOTOS = {
      101: { src: CLUB_PHOTO('10/02/4480d979-f47b-454d-bf86-715d805c9176/973-COMM-Trade-Period-Creative-Web-Amartey.jpg'), cx: 0.516, top: 0.02, size: 0.42 },   // Amartey
      102: { src: CLUB_PHOTO('10/13/53e66c27-4af3-4f96-accc-512ed9a0164a/973-COMM-Trade-Period-Creative-Web-Whitfield.jpg'), cx: 0.489, top: 0, size: 0.38 },   // Whitfield
      103: { src: CLUB_PHOTO('11/04/dac435b3-ab17-4ed4-96ab-14c76d30a2c3/Parker4x5-3.png'), cx: 0.4, top: 0, size: 0.7 },   // Parker
      104: { src: CLUB_PHOTO('11/25/39636a17-0201-45b4-8309-cd2a138ef8f2/1203-COMM-Cody-Walker-Carousel-Family-2.jpg'), cx: 0.559, top: 0.07, size: 0.6 },   // Walker
      105: { src: CLUB_PHOTO('11/20/6a6cb9e4-fca4-45cf-b796-4b09012cd289/1124-COMM-AFL-Draft-Creative-Web-1-.jpg'), cx: 0.489, top: 0.089, size: 0.38 },   // Spawton-Guy
      106: { src: CLUB_PHOTO('11/20/1e5d6705-ce60-49bf-a23d-dd094e573cf9/1124-COMM-AFL-Draft-Creative-Web.jpg'), cx: 0.469, top: 0.095, size: 0.36 },   // Watkins
      107: { src: CLUB_PHOTO('11/20/37bef6c9-219e-4ab7-9855-ab80d8eb93fc/1124-COMM-AFL-Draft-Creative-Web-2-.jpg'), cx: 0.53, top: 0.09, size: 0.36 },   // Herbert
      108: { src: CLUB_PHOTO('11/23/36b4eca6-5879-425c-bb8c-9747d5f12c8c/1124-COMM-AFL-Draft-Creative-Web-3-.jpg'), cx: 0.499, top: 0.09, size: 0.38 },   // Prasad
      109: { src: CLUB_PHOTO('11/26/b5e1f295-346b-400f-a5f9-4c92dadfc329/1124-COMM-AFL-Draft-Creative-Web.jpg'), cx: 0.501, top: 0.095, size: 0.36 },   // Leach
    };

    const CARLTON_PLAYERS_2027 = CARLTON_PLAYERS
      .filter(p => !LIST_CHANGES_2027.out.some(o => o.name === p.name))
      .map(p => {
        const moved = LIST_CHANGES_2027.renumbered.find(r => r.name === p.name);
        return { ...p, recruit: false, ...(moved ? { number: moved.number } : {}) };
      })
      .concat(LIST_CHANGES_2027.in.map(({ how, from, note, ...p }) => p));

    // From Squiggle (api.squiggle.com.au, 28 Nov 2026). From R17 the AFL hasn't fixed days or times yet:
    // those games say "Week of …" (tbc: true) and `start` is the Monday of that week. Times are Melbourne time.
    const FIXTURE_2027 = [
      { round: 'R1', date: 'Sat Mar 20', time: '12:35pm', opponent: 'Richmond', venue: 'MCG', home: false, start: '2027-03-20T12:35:00+11:00' },
      { round: 'R2', date: 'Fri Mar 26', time: '3:15pm', opponent: 'North Melbourne', venue: 'Marvel', home: false, start: '2027-03-26T15:15:00+11:00', tag: 'Good Friday' },
      { round: 'R3', date: 'Fri Apr 2', time: '7:50pm', opponent: 'Brisbane', venue: 'Marvel', home: true, start: '2027-04-02T19:50:00+11:00' },
      { round: 'R4', date: 'Sat Apr 10', time: '1:35pm', opponent: 'Melbourne', venue: 'Adelaide Oval', home: true, start: '2027-04-10T13:35:00+10:00', tag: 'Gather Round' },
      { round: 'R5', date: 'Thu Apr 15', time: '7:30pm', opponent: 'Collingwood', venue: 'MCG', home: true, start: '2027-04-15T19:30:00+10:00' },
      { round: 'R6', date: 'Sat Apr 24', time: '8:10pm', opponent: 'Port Adelaide', venue: 'Adelaide Oval', home: false, start: '2027-04-24T20:10:00+10:00' },
      { round: 'R7', date: 'Fri Apr 30', time: '7:40pm', opponent: 'Hawthorn', venue: 'MCG', home: false, start: '2027-04-30T19:40:00+10:00' },
      { round: 'R8', date: 'Thu May 6', time: '7:30pm', opponent: 'Geelong', venue: 'MCG', home: true, start: '2027-05-06T19:30:00+10:00' },
      { round: 'R9', date: 'Sun May 16', time: '3:15pm', opponent: 'Western Bulldogs', venue: 'MCG', home: true, start: '2027-05-16T15:15:00+10:00' },
      { round: 'R10', date: 'Sun May 23', time: '6:10pm', opponent: 'Gold Coast', venue: 'TIO Stadium', home: false, start: '2027-05-23T18:10:00+10:00' },
      { round: 'R11', date: 'Sun May 30', time: '6:10pm', opponent: 'Fremantle', venue: 'Marvel', home: true, start: '2027-05-30T18:10:00+10:00' },
      { round: 'R12', date: 'Sun Jun 6', time: '8:10pm', opponent: 'West Coast', venue: 'Optus Stadium', home: false, start: '2027-06-06T20:10:00+10:00' },
      { round: 'R13', date: 'Sun Jun 13', time: '7:20pm', opponent: 'Essendon', venue: 'MCG', home: true, start: '2027-06-13T19:20:00+10:00' },
      { round: 'R14', date: '', time: '', opponent: 'BYE', venue: '', home: null },
      { round: 'R15', date: 'Sun Jun 27', time: '3:15pm', opponent: 'St Kilda', venue: 'Marvel', home: false, start: '2027-06-27T15:15:00+10:00' },
      { round: 'R16', date: 'Sat Jul 3', time: '7:35pm', opponent: 'North Melbourne', venue: 'Marvel', home: true, start: '2027-07-03T19:35:00+10:00' },
      { round: 'R17', date: 'Week of Jul 5', time: '', opponent: 'GWS', venue: 'ENGIE Stadium', home: false, start: '2027-07-05T12:00:00+10:00', tbc: true },
      { round: 'R18', date: 'Week of Jul 12', time: '', opponent: 'Melbourne', venue: 'MCG', home: true, start: '2027-07-12T12:00:00+10:00', tbc: true },
      { round: 'R19', date: 'Week of Jul 19', time: '', opponent: 'Geelong', venue: 'GMHBA Stadium', home: false, start: '2027-07-19T12:00:00+10:00', tbc: true },
      { round: 'R20', date: 'Week of Jul 26', time: '', opponent: 'Adelaide', venue: 'Marvel', home: true, start: '2027-07-26T12:00:00+10:00', tbc: true },
      { round: 'R21', date: 'Week of Aug 2', time: '', opponent: 'Collingwood', venue: 'MCG', home: false, start: '2027-08-02T12:00:00+10:00', tbc: true },
      { round: 'R22', date: 'Week of Aug 9', time: '', opponent: 'Sydney', venue: 'SCG', home: false, start: '2027-08-09T12:00:00+10:00', tbc: true },
      { round: 'R23', date: 'Week of Aug 16', time: '', opponent: 'Port Adelaide', venue: 'MCG', home: true, start: '2027-08-16T12:00:00+10:00', tbc: true },
      { round: 'R24', date: 'Week of Aug 23', time: '', opponent: 'GWS', venue: 'Marvel', home: true, start: '2027-08-23T12:00:00+10:00', tbc: true },
    ];
    const RESULTS_2027 = {};
    const MATCH_STATS_2027 = {};

// ------------------- Season registry -------------------
    const SEASONS = {
      2026: { year: 2026, players: CARLTON_PLAYERS, fixture: FIXTURE_2026, results: RESULTS_2026,
              stats: MATCH_STATS, seeds: buildSeedRatings, seedKey: 'carlton-seed-version', listChanges: null },
      2027: { year: 2027, players: CARLTON_PLAYERS_2027, fixture: FIXTURE_2027, results: RESULTS_2027,
              stats: MATCH_STATS_2027, seeds: () => ({}), seedKey: 'carlton-seed-version-2027', listChanges: LIST_CHANGES_2027 },
    };
