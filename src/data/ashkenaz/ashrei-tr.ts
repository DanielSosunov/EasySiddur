/**
 * Standard American Ashkenazi transliteration ("o"-style holam, ArtScroll /
 * Metsudah convention) for Ashrei.
 * Keyed by PrayerSegment.id from src/data/shared/ashrei-sections.ts.
 */
export interface AshkenaziSegmentTr {
  tr: string;
  words: string[];
}

export const ASHREI_ASHKENAZI_TR: Record<string, AshkenaziSegmentTr> = {
  'ashrei-intro-2': {
    tr: 'Ash-REI yo-sh’VEI vei-SE-cho, od y’ha-l’LU-cho SE-loh.',
    words: ['ash-REI', 'yo-sh’VEI', 'vei-SE-cho', 'od', 'y’ha-l’LU-cho', 'SE-loh'],
  },
  'ashrei-intro-3': {
    tr: 'Ash-REI ho-OM she-KO-choh lo, ash-REI ho-OM she-A-do-NOY E-lo-HOV.',
    words: ['ash-REI', 'ho-OM', 'she-KO-choh', 'lo', 'ash-REI', 'ho-OM', 'she-A-do-NOY', 'E-lo-HOV'],
  },
  'ps145-1': {
    tr: 'T’hi-LOH l’do-VID, a-ro-mim-CHO E-lo-HOY ha-ME-lech, va-a-vo-r’CHOH shim-CHO l’O-lom vo-ED.',
    words: [
      't’hi-LOH',
      'l’do-VID',
      'a-ro-mim-CHO',
      'E-lo-HOY',
      'ha-ME-lech',
      'va-a-vo-r’CHOH',
      'shim-CHO',
      'l’O-lom',
      'vo-ED',
    ],
  },
  'ps145-2': {
    tr: 'B’chol YOM a-vo-r’CHE-ko, va-a-ha-l’LOH shim-CHO l’O-lom vo-ED.',
    words: ['b’chol YOM', 'a-vo-r’CHE-ko', 'va-a-ha-l’LOH', 'shim-CHO', 'l’O-lom', 'vo-ED'],
  },
  'ps145-3': {
    tr: 'Go-DOL A-do-NOY u-m’hu-LOL m’OD, v’lig-du-lo-SO ein CHEI-ker.',
    words: ['go-DOL', 'A-do-NOY', 'u-m’hu-LOL', 'm’OD', 'v’lig-du-lo-SO', 'ein', 'CHEI-ker'],
  },
  'ps145-4': {
    tr: 'Dor l’DOR y’sha-BACH ma-a-SEI-cho, u-g’vu-ro-SEI-cho ya-GI-du.',
    words: ['dor', 'l’DOR', 'y’sha-BACH', 'ma-a-SEI-cho', 'u-g’vu-ro-SEI-cho', 'ya-GI-du'],
  },
  'ps145-5': {
    tr: 'Ha-DAR k’VOD ho-DE-cho, v’div-REI nif-l’o-SEI-cho o-SI-choh.',
    words: ['ha-DAR', 'k’VOD', 'ho-DE-cho', 'v’div-REI', 'nif-l’o-SEI-cho', 'o-SI-choh'],
  },
  'ps145-6': {
    tr: 'Ve-e-ZUZ no-r’o-SEI-cho yo-MEI-ru, u-g’du-los-CHO a-sa-p’RE-noh.',
    words: ['ve-e-ZUZ', 'no-r’o-SEI-cho', 'yo-MEI-ru', 'u-g’du-los-CHO', 'a-sa-p’RE-noh'],
  },
  'ps145-7': {
    tr: 'ZEI-cher rav tuv-CHO ya-BI-u, v’tzid-kos-CHO y’ra-NEI-nu.',
    words: ['ZEI-cher', 'rav tuv-CHO', 'ya-BI-u', 'v’tzid-kos-CHO', 'y’ra-NEI-nu'],
  },
  'ps145-8': {
    tr: 'Cha-NUN v’ra-CHUM A-do-NOY, E-rech a-PA-yim u-g’dol CHO-sed.',
    words: ['cha-NUN', 'v’ra-CHUM', 'A-do-NOY', 'E-rech', 'a-PA-yim', 'u-g’dol CHO-sed'],
  },
  'ps145-9': {
    tr: 'Tov A-do-NOY la-KOL, v’ra-cha-MOV al kol ma-a-SOV.',
    words: ['tov A-do-NOY', 'la-KOL', 'v’ra-cha-MOV', 'al kol ma-a-SOV'],
  },
  'ps145-10': {
    tr: 'Yo-DU-cho A-do-NOY kol ma-a-SEI-cho, va-cha-si-DEI-cho y’vo-r’CHU-choh.',
    words: ['yo-DU-cho', 'A-do-NOY', 'kol ma-a-SEI-cho', 'va-cha-si-DEI-cho', 'y’vo-r’CHU-choh'],
  },
  'ps145-11': {
    tr: 'K’VOD mal-chus-CHO yo-MEI-ru, u-g’vu-ros-CHO y’da-BEI-ru.',
    words: ['k’VOD', 'mal-chus-CHO', 'yo-MEI-ru', 'u-g’vu-ros-CHO', 'y’da-BEI-ru'],
  },
  'ps145-12': {
    tr: 'L’ho-DI-a liv-NEI ho-o-DOM g’vu-ro-SOV, u-ch’VOD ha-DAR mal-chu-SO.',
    words: ['l’ho-DI-a', 'liv-NEI', 'ho-o-DOM', 'g’vu-ro-SOV', 'u-ch’VOD', 'ha-DAR', 'mal-chu-SO'],
  },
  'ps145-13': {
    tr: 'Mal-chus-CHO mal-CHUS kol o-lo-MIM, u-mem-shal-t’CHO b’chol DOR vo-DOR.',
    words: [
      'mal-chus-CHO',
      'mal-CHUS',
      'kol o-lo-MIM',
      'u-mem-shal-t’CHO',
      'b’chol DOR',
      'vo-DOR',
    ],
  },
  'ps145-14': {
    tr: 'So-MEICH A-do-NOY l’chol ha-no-f’LIM, v’zo-KEIF l’chol ha-k’fu-FIM.',
    words: ['so-MEICH', 'A-do-NOY', 'l’chol ha-no-f’LIM', 'v’zo-KEIF', 'l’chol ha-k’fu-FIM'],
  },
  'ps145-15': {
    tr: 'Ei-nei CHOL ei-LEI-cho y’sa-BEI-ru, v’a-TOH no-sein lo-HEM es och-LOM b’i-TO.',
    words: [
      'ei-nei CHOL',
      'ei-LEI-cho',
      'y’sa-BEI-ru',
      'v’a-TOH',
      'no-sein lo-HEM',
      'es och-LOM',
      'b’i-TO',
    ],
  },
  'ps145-16': {
    tr: 'Po-SEI-ach es yo-DE-cho, u-mas-BI-a l’chol CHAI ro-TZON.',
    words: ['po-SEI-ach', 'es yo-DE-cho', 'u-mas-BI-a', 'l’chol CHAI', 'ro-TZON'],
  },
  'ps145-17': {
    tr: 'Tza-DIK A-do-NOY b’chol d’ro-CHOV, v’cho-SID b’chol ma-a-SOV.',
    words: ['tza-DIK', 'A-do-NOY', 'b’chol d’ro-CHOV', 'v’cho-SID', 'b’chol ma-a-SOV'],
  },
  'ps145-18': {
    tr: 'Ko-ROV A-do-NOY l’chol ko-r’OV, l’CHOL a-SHER yik-ro-U-hu ve-e-MES.',
    words: [
      'ko-ROV',
      'A-do-NOY',
      'l’chol ko-r’OV',
      'l’CHOL',
      'a-SHER',
      'yik-ro-U-hu',
      've-e-MES',
    ],
  },
  'ps145-19': {
    tr: 'R’tzon y’rei-OV ya-a-SEH, v’es shav-o-SOM yish-MA v’yo-shi-EIM.',
    words: ['r’tzon y’rei-OV', 'ya-a-SEH', 'v’es shav-o-SOM', 'yish-MA', 'v’yo-shi-EIM'],
  },
  'ps145-20': {
    tr: 'Sho-MEIR A-do-NOY es kol o-ha-VOV, v’EIS kol ho-r’sho-IM yash-MID.',
    words: ['sho-MEIR', 'A-do-NOY', 'es kol o-ha-VOV', 'v’EIS', 'kol ho-r’sho-IM', 'yash-MID'],
  },
  'ps145-21': {
    tr: 'T’hi-LAS A-do-NOY y’da-BER pi, vi-vo-REICH kol bo-SOR sheim kod-SHO l’O-lom vo-ED.',
    words: [
      't’hi-LAS',
      'A-do-NOY',
      'y’da-BER',
      'pi',
      'vi-vo-REICH',
      'kol bo-SOR',
      'sheim',
      'kod-SHO',
      'l’O-lom',
      'vo-ED',
    ],
  },
  'ashrei-closing-1': {
    tr: 'Va-a-NACH-nu n’vo-REICH YOH mei-a-TOH v’ad o-LOM, ha-l’lu-YOH.',
    words: ['va-a-NACH-nu', 'n’vo-REICH', 'YOH', 'mei-a-TOH', 'v’ad o-LOM', 'ha-l’lu-YOH'],
  },
};
