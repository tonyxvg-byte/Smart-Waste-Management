/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Customer, SalesLead, Transaction, Employee, Vehicle, Route, Job, LandfillLog, RecyclingLog, InventoryItem } from './types';

export const LAOS_PROVINCES = [
  "Attapeu",
  "Bokeo",
  "Bolikhamxai",
  "Champasak",
  "Houaphanh",
  "Khammouane",
  "Luang Namtha",
  "Luang Prabang",
  "Oudomxay",
  "Phongsaly",
  "Salavan",
  "Savannakhet",
  "Sekong",
  "Vientiane Capital (Prefecture)",
  "Vientiane Province",
  "Sainyabuli (Sayaboury)",
  "Xaisomboun (the 18th province, established in 2013)",
  "Xiangkhouang"
] as const;

export type LaosProvince = typeof LAOS_PROVINCES[number];

export interface District {
  code: string;
  englishName: string;
  laoName: string;
}

export const PROVINCIAL_DISTRICTS: Record<LaosProvince, District[]> = {
  "Attapeu": [
    { code: "17-Jan", englishName: "Saysetha District", laoName: "ເມືອງໄຊເສດຖາ" },
    { code: "17-Feb", englishName: "Samakkhixay District", laoName: "ເມືອງສາມັກຄີໄຊ" },
    { code: "17-Mar", englishName: "Sanamxay District", laoName: "ເມືອງສະໜາມໄຊ" },
    { code: "17-Apr", englishName: "Sanxay District", laoName: "ເມືອງສານໄຊ" },
    { code: "17-May", englishName: "Phouvong District", laoName: "ເມືອງພູວົງ" }
  ],
  "Bokeo": [
    { code: "05-Jan", englishName: "Houayxay District", laoName: "ເມືອງຫ້ວຍຊາຍ" },
    { code: "05-Feb", englishName: "Ton Pheung District", laoName: "ເມືອງຕົ້ນເຜິ້ງ" },
    { code: "05-Mar", englishName: "Meung District", laoName: "ເມືອງເມິງ" },
    { code: "05-Apr", englishName: "Pha Oudom District", laoName: "ເມືອງຜາອຸດົມ" },
    { code: "05-May", englishName: "Pak Tha District", laoName: "ເມືອງປາກທາ" }
  ],
  "Bolikhamxai": [
    { code: "11-Jan", englishName: "Paxxan District", laoName: "ເມືອງປາກຊັນ" },
    { code: "11-Feb", englishName: "Thaphabat District", laoName: "ເມືອງທ່າພະບາດ" },
    { code: "11-Mar", englishName: "Pakkading District", laoName: "ເມືອງປາກກະດິງ" },
    { code: "11-Apr", englishName: "Borikhane District", laoName: "ເມືອງບໍລິຄັນ" },
    { code: "11-May", englishName: "Khamkeut District", laoName: "ເມືອງຄຳເກີດ" },
    { code: "11-Jun", englishName: "Viengthong District", laoName: "ເມືອງວຽງທອງ" },
    { code: "11-Jul", englishName: "Xaychamphon District", laoName: "ເມືອງໄຊຈຳພອນ" }
  ],
  "Champasak": [
    { code: "16-Jan", englishName: "Pakse District", laoName: "ເມືອງປາກເຊ" },
    { code: "16-Feb", englishName: "Sanasomboun District", laoName: "ເມືອງຊະນະສົມບູນ" },
    { code: "16-Mar", englishName: "Batiengchaleunsouk District", laoName: "ເມືອງບາຈຽງຈະເລີນສຸກ" },
    { code: "16-Apr", englishName: "Paksong District", laoName: "ເມືອງປາກຊ່ອງ" },
    { code: "16-May", englishName: "Pathouphone District", laoName: "ເມືອງປະທຸມພອນ" },
    { code: "16-Jun", englishName: "Phonthong District", laoName: "ເມືອງໂພນທອງ" },
    { code: "16-Jul", englishName: "Champassack District", laoName: "ເມືອງຈຳປາສັກ" },
    { code: "16-Aug", englishName: "Soukhoumma District", laoName: "ເມືອງສຸຂຸມາ" },
    { code: "16-Sep", englishName: "Mounlapamok District", laoName: "ເມືອງມູນລະປະໂມກ" },
    { code: "16-Oct", englishName: "Khong District", laoName: "ເມືອງໂຂງ" }
  ],
  "Houaphanh": [
    { code: "07-Jan", englishName: "Xam Neua District", laoName: "ເມືອງຊຳເໜືອ" },
    { code: "07-Feb", englishName: "Xiengkho District", laoName: "ເມືອງຊຽງຄໍ້" },
    { code: "07-Mar", englishName: "Hiam District", laoName: "ເມືອງຮ້ຽມ" },
    { code: "07-Apr", englishName: "Viengxay District", laoName: "ເມືອງວຽງໄຊ" },
    { code: "07-May", englishName: "Houameuang District", laoName: "ເມືອງຫົວເມືອງ" },
    { code: "07-Jun", englishName: "Samtay District", laoName: "ເມືອງຊຳໃຕ້" },
    { code: "07-Jul", englishName: "Sop Bao District", laoName: "ເມືອງສົບເບົາ" },
    { code: "07-Aug", englishName: "Et District", laoName: "ເມືອງແອດ" },
    { code: "07-Sep", englishName: "Kone District", laoName: "ເມືອງກວັນ" },
    { code: "07-Oct", englishName: "Xon District", laoName: "ເມືອງຊ່ອນ" }
  ],
  "Khammouane": [
    { code: "12-Jan", englishName: "Thakhek District", laoName: "ເມືອງທ່າແຂກ" },
    { code: "12-Feb", englishName: "Mahaxay District", laoName: "ເມືອງມະຫາໄຊ" },
    { code: "12-Mar", englishName: "Nong Bok District", laoName: "ເມືອງໜອງບົກ" },
    { code: "12-Apr", englishName: "Hineboune District", laoName: "ເມືອງຫີນບູນ" },
    { code: "12-May", englishName: "Yommalath District", laoName: "ເມືອງຍົມມະລາດ" },
    { code: "12-Jun", englishName: "Boualapha District", laoName: "ເມືອງບົວລະພາ" },
    { code: "12-Jul", englishName: "Nakai District", laoName: "ເມືອງນາກາຍ" },
    { code: "12-Aug", englishName: "Sebangphay District", laoName: "ເມືອງເຊບັ້ງໄຟ" },
    { code: "12-Sep", englishName: "Xaibouathong District", laoName: "ເມືອງໄຊບົວທອງ" },
    { code: "12-Oct", englishName: "Kounkham District", laoName: "ເມືອງຄູນຄຳ" }
  ],
  "Luang Namtha": [
    { code: "03-Jan", englishName: "Namtha District", laoName: "ເມືອງຫຼວງນ້ຳທາ" },
    { code: "03-Feb", englishName: "Sing District", laoName: "ເມືອງສິງ" },
    { code: "03-Mar", englishName: "Long District", laoName: "ເມືອງລອງ" },
    { code: "03-Apr", englishName: "Viengphoukha District", laoName: "ເມືອງວຽງພູຄາ" },
    { code: "03-May", englishName: "Na Le District", laoName: "ເມືອງນາແລ" }
  ],
  "Luang Prabang": [
    { code: "06-Jan", englishName: "Luang Prabang District", laoName: "ເມືອງຫຼວງພະບາງ" },
    { code: "06-Feb", englishName: "Xiengkneun District", laoName: "ເມືອງຊຽງເງິນ" },
    { code: "06-Mar", englishName: "Nane District", laoName: "ເມືອງນານ" },
    { code: "06-Apr", englishName: "Pak Ou District", laoName: "ເມືອງປາກອູ" },
    { code: "06-May", englishName: "Nam Bak District", laoName: "ເມືອງນ້ຳບາກ" },
    { code: "06-Jun", englishName: "Ngoy District", laoName: "ເມືອງງອຍ" },
    { code: "06-Jul", englishName: "Pak Seng District", laoName: "ເມືອງປາກແຊງ" },
    { code: "06-Aug", englishName: "Phonxay District", laoName: "ເມືອງໂພນໄຊ" },
    { code: "06-Sep", englishName: "Chomphet District", laoName: "ເມືອງຈອມເພັດ" },
    { code: "06-Oct", englishName: "Viengkham District", laoName: "ເມືອງວຽງຄຳ" },
    { code: "06-Nov", englishName: "Phoukhoune District", laoName: "ເມືອງພູຄູນ" },
    { code: "06-Dec", englishName: "Phonthong District", laoName: "ເມືອງໂພນທອງ" }
  ],
  "Oudomxay": [
    { code: "04-Jan", englishName: "Xay District", laoName: "ເມືອງໄຊ" },
    { code: "04-Feb", englishName: "La District", laoName: "ເມືອງຫຼາ" },
    { code: "04-Mar", englishName: "Na Mo District", laoName: "ເມືອງນາໝໍ" },
    { code: "04-Apr", englishName: "Nga District", laoName: "ເມືອງງາ" },
    { code: "04-May", englishName: "Beng District", laoName: "ເມືອງແບ່ງ" },
    { code: "04-Jun", englishName: "Houne District", laoName: "ເມືອງຮຸນ" },
    { code: "04-Jul", englishName: "Pak Beng District", laoName: "ເມືອງປາກແບ່ງ" }
  ],
  "Phongsaly": [
    { code: "02-Jan", englishName: "Phongsaly District", laoName: "ເມືອງຜົ້ງສາລີ" },
    { code: "02-Feb", englishName: "May District", laoName: "ເມືອງໃໝ່" },
    { code: "02-Mar", englishName: "Khoua District", laoName: "ເມືອງຂວາ" },
    { code: "02-Apr", englishName: "Samphanh District", laoName: "ເມືອງສຳພັນ" },
    { code: "02-May", englishName: "Boun Neua District", laoName: "ເມືອງບຸນເໜືອ" },
    { code: "02-Jun", englishName: "Yot Ou District", laoName: "ເມືອງຍອດອູ" },
    { code: "02-Jul", englishName: "Boun Tay District", laoName: "ເມືອງບຸນໃຕ້" }
  ],
  "Salavan": [
    { code: "14-Jan", englishName: "Saravane District", laoName: "ເມືອງສາລະວັນ" },
    { code: "14-Feb", englishName: "Ta Oy District", laoName: "ເມືອງຕະໂອ້ຍ" },
    { code: "14-Mar", englishName: "Toumlane District", laoName: "ເມືອງຕຸ້ມລານ" },
    { code: "14-Apr", englishName: "Lakhonepheng District", laoName: "ເມືອງລະຄອນເພັງ" },
    { code: "14-May", englishName: "Vapy District", laoName: "ເມືອງວາປີ" },
    { code: "14-Jun", englishName: "Khongsedone District", laoName: "ເມືອງຄົງເຊໂດນ" },
    { code: "14-Jul", englishName: "Lao Ngam District", laoName: "ເມືອງເລົ່າງາມ" },
    { code: "14-Aug", englishName: "Sa Mouay District", laoName: "ເມືອງສະມ້ວຍ" }
  ],
  "Savannakhet": [
    { code: "13-Jan", englishName: "Kaysone Phomvihane District", laoName: "ເມືອງໄກສອນ ພົມວິຫານ" },
    { code: "13-Feb", englishName: "Outhoumphone District", laoName: "ເມືອງອຸທຸມພອນ" },
    { code: "13-Mar", englishName: "Atsaphangthong District", laoName: "ເມືອງອາດສະພັງທອງ" },
    { code: "13-Apr", englishName: "Phine District", laoName: "ເມືອງພີນ" },
    { code: "13-May", englishName: "Seponh District", laoName: "ເມືອງເຊໂປນ" },
    { code: "13-Jun", englishName: "Nong District", laoName: "ເມືອງນອງ" },
    { code: "13-Jul", englishName: "Thapangthong District", laoName: "ເມືອງທ່າປາງທອງ" },
    { code: "13-Aug", englishName: "Songkhone District", laoName: "ເມືອງສອງຄອນ" },
    { code: "13-Sep", englishName: "Champhone District", laoName: "ເມືອງຈຳພອນ" },
    { code: "13-Oct", englishName: "Xonaboury District", laoName: "ເມືອງໄຊພູທອງ" },
    { code: "13-Nov", englishName: "Xayboury District", laoName: "ເມືອງໄຊບູລີ" },
    { code: "13-Dec", englishName: "Viraboury District", laoName: "ເມືອງວີລະບູລີ" },
    { code: "13-13", englishName: "Assaphone District", laoName: "ເມືອງອັດສະພອນ" },
    { code: "13-14", englishName: "Xonboury District", laoName: "ເມືອງໄຊພູທອງ" },
    { code: "13-15", englishName: "Thaphalanxay District", laoName: "ເມືອງພະລານໄຊ" }
  ],
  "Sekong": [
    { code: "15-Jan", englishName: "La Mam District", laoName: "ເມືອງລະມາມ" },
    { code: "15-Feb", englishName: "Kaleum District", laoName: "ເມືອງກະລືມ" },
    { code: "15-Mar", englishName: "Dak Cheung District", laoName: "ເມືອງດາກຈຶງ" },
    { code: "15-Apr", englishName: "Tha Teng District", laoName: "ເມືອງທ່າແຕງ" }
  ],
  "Vientiane Capital (Prefecture)": [
    { code: "01-Jan", englishName: "Chanthabuly District", laoName: "ເມືອງຈັນທະບູລີ" },
    { code: "01-Feb", englishName: "Sikhottabong District", laoName: "ເມືອງສີໂຄດຕະບອງ" },
    { code: "01-Mar", englishName: "Xaysetha District", laoName: "ເມືອງໄຊເສດຖາ" },
    { code: "01-Apr", englishName: "Sisattanak District", laoName: "ເມືອງສີສັດຕະນາກ" },
    { code: "01-May", englishName: "Naxaithong District", laoName: "ເມືອງນາຊາຍທອງ" },
    { code: "01-Jun", englishName: "Xaythany District", laoName: "ເມືອງໄຊທານີ" },
    { code: "01-Jul", englishName: "Hadxayfong District", laoName: "ເມືອງຫາດຊາຍຟອງ" },
    { code: "01-Aug", englishName: "Sangthong District", laoName: "ເມືອງສັງທອງ" },
    { code: "01-Sep", englishName: "Mayparkngum district", laoName: "ເມືອງປາກງື່ມ" }
  ],
  "Vientiane Province": [
    { code: "10-Jan", englishName: "Phonhong District", laoName: "ເມືອງໂພນໂຮງ" },
    { code: "10-Feb", englishName: "Thoulakhom District", laoName: "ເມືອງທຸລະຄົມ" },
    { code: "10-Mar", englishName: "Keo Oudom District", laoName: "ເມືອງແກ້ວອຸດົມ" },
    { code: "10-Apr", englishName: "Kasy District", laoName: "ເມືອງກາສີ" },
    { code: "10-May", englishName: "Vangvieng District", laoName: "ເມືອງວັງວຽງ" },
    { code: "10-Jun", englishName: "Feuang District", laoName: "ເມືອງເຟືອງ" },
    { code: "10-Jul", englishName: "Xanakharm District", laoName: "ເມືອງຊະນະຄາມ" },
    { code: "10-Aug", englishName: "Mad District", laoName: "ເມືອງແມດ" },
    { code: "10-Sep", englishName: "Viengkham District", laoName: "ເມືອງວຽງຄຳ" },
    { code: "10-Oct", englishName: "Hinhurp District", laoName: "ເມືອງຫີນເຫີບ" },
    { code: "10-Nov", englishName: "Meun District", laoName: "ເມືອງໝື່ນ" }
  ],
  "Sainyabuli (Sayaboury)": [
    { code: "08-Jan", englishName: "Sainyabuli District", laoName: "ເມືອງໄຊຍະບູລີ" },
    { code: "08-Feb", englishName: "Khop District", laoName: "ເມືອງຄອບ" },
    { code: "08-Mar", englishName: "Hongsa District", laoName: "ເມືອງຫົງສາ" },
    { code: "08-Apr", englishName: "Ngeun District", laoName: "ເມືອງເງິນ" },
    { code: "08-May", englishName: "Xienghone District", laoName: "ເມືອງຊຽງຮ່ອນ" },
    { code: "08-Jun", englishName: "Phiang District", laoName: "ເມືອງພຽງ" },
    { code: "08-Jul", englishName: "Parklai District", laoName: "ເມືອງປາກລາຍ" },
    { code: "08-Aug", englishName: "Kenethao District", laoName: "ເມືອງແກ່ນທ້າວ" },
    { code: "08-Sep", englishName: "Botene District", laoName: "ເມືອງບໍ່ແຕນ" },
    { code: "08-Oct", englishName: "Thongmyxay District", laoName: "ເມືອງທົ່ງມີໄຊ" },
    { code: "08-Nov", englishName: "Xaisathan District", laoName: "ເມືອງໄຊສະຖານ" }
  ],
  "Xaisomboun (the 18th province, established in 2013)": [
    { code: "18-Jan", englishName: "Anouvong District", laoName: "ເມືອງອານຸວົງ" },
    { code: "18-Feb", englishName: "Longchaeng District", laoName: "ເມືອງລ້ອງແຈ້ງ" },
    { code: "18-Mar", englishName: "Longxan District", laoName: "ເມືອງລ້ອງຊານ" },
    { code: "18-Apr", englishName: "Hom District", laoName: "ເມືອງຮົ່ມ" },
    { code: "18-May", englishName: "Thathom District", laoName: "ເມືອງທ່າໂທມ" }
  ],
  "Xiangkhouang": [
    { code: "09-Jan", englishName: "Pek District", laoName: "ເມືອງແປກ" },
    { code: "09-Feb", englishName: "Kham District", laoName: "ເມືອງຄຳ" },
    { code: "09-Mar", englishName: "Nong Het District", laoName: "ເມືອງໜອງແຮດ" },
    { code: "09-Apr", englishName: "Khoune District", laoName: "ເມືອງຄູນ" },
    { code: "09-May", englishName: "Mok May District", laoName: "ເມືອງໝອກໃໝ່" },
    { code: "09-Jun", englishName: "Phou Kout District", laoName: "ເມືອງພູກູດ" },
    { code: "09-Jul", englishName: "Phaxay District", laoName: "ເມືອງຜາໄຊ" }
  ]
};

export interface ProvincialAdmin {
  name: string;
  email: string;
  phone: string;
  status: 'Active' | 'Suspended' | 'Vacant';
  assignedAt: string;
}

export interface ProvincialData {
  customers: Customer[];
  leads: SalesLead[];
  transactions: Transaction[];
  employees: Employee[];
  vehicles: Vehicle[];
  routes: Route[];
  jobs: Job[];
  landfillLogs: LandfillLog[];
  recyclingLogs: RecyclingLog[];
  inventoryItems: InventoryItem[];
  admin: ProvincialAdmin;
}

// Pre-configured default admins for each province
export const INITIAL_PROVINCIAL_ADMINS: Record<LaosProvince, ProvincialAdmin> = {
  "Attapeu": { name: "Khamla Phommavong", email: "khamla.attapeu@smartwaste.gov.la", phone: "+856 36 211029", status: "Active", assignedAt: "2024-03-12" },
  "Bokeo": { name: "Soukakhone Keo", email: "soukakhone.bokeo@smartwaste.gov.la", phone: "+856 84 214930", status: "Active", assignedAt: "2025-01-15" },
  "Bolikhamxai": { name: "Somphone Sengchanh", email: "somphone.bolikhamxai@smartwaste.gov.la", phone: "+856 54 212044", status: "Active", assignedAt: "2024-08-19" },
  "Champasak": { name: "Phoutthasinh Sisoulath", email: "phoutthasinh.champasak@smartwaste.gov.la", phone: "+856 31 211043", status: "Active", assignedAt: "2023-11-01" },
  "Houaphanh": { name: "Sengchanh Luangrath", email: "sengchanh.houaphanh@smartwaste.gov.la", phone: "+856 64 212553", status: "Active", assignedAt: "2024-05-14" },
  "Khammouane": { name: "Vannasinh Thammavong", email: "vannasinh.khammouane@smartwaste.gov.la", phone: "+856 51 212039", status: "Active", assignedAt: "2025-02-10" },
  "Luang Namtha": { name: "Bouaphanh Vongphachanh", email: "bouaphanh.namtha@smartwaste.gov.la", phone: "+856 86 211445", status: "Active", assignedAt: "2024-09-01" },
  "Luang Prabang": { name: "Chansamone Pathammavong", email: "chansamone.prabang@smartwaste.gov.la", phone: "+856 71 252202", status: "Active", assignedAt: "2023-04-18" },
  "Oudomxay": { name: "Phetphoxay Souvannarath", email: "phetphoxay.oudomxay@smartwaste.gov.la", phone: "+856 81 212394", status: "Active", assignedAt: "2025-04-20" },
  "Phongsaly": { name: "Bounnhang Keobandith", email: "bounnhang.phongsaly@smartwaste.gov.la", phone: "+856 88 210049", status: "Vacant", assignedAt: "2026-02-01" },
  "Salavan": { name: "Sithong Phomvihane", email: "sithong.salavan@smartwaste.gov.la", phone: "+856 34 211244", status: "Active", assignedAt: "2024-10-15" },
  "Savannakhet": { name: "Sengaloun Sayasene", email: "sengaloun.savan@smartwaste.gov.la", phone: "+856 41 212003", status: "Active", assignedAt: "2023-07-22" },
  "Sekong": { name: "Khamphouy Sayasit", email: "khamphouy.sekong@smartwaste.gov.la", phone: "+856 38 211394", status: "Active", assignedAt: "2024-12-05" },
  "Vientiane Capital (Prefecture)": { name: "Ketsana Vongphachanh", email: "ketsana.vong@smartwaste.gov.la", phone: "+856 21 445566", status: "Active", assignedAt: "2022-01-10" },
  "Vientiane Province": { name: "Anousone Douangphoumy", email: "anousone.vprov@smartwaste.gov.la", phone: "+856 23 441029", status: "Active", assignedAt: "2024-06-25" },
  "Sainyabuli (Sayaboury)": { name: "Bounmy Sisoulith", email: "bounmy.sainyabuli@smartwaste.gov.la", phone: "+856 74 212940", status: "Active", assignedAt: "2024-02-28" },
  "Xaisomboun (the 18th province, established in 2013)": { name: "Somchith Sayasone", email: "somchith.xaisomboun@smartwaste.gov.la", phone: "+856 26 210111", status: "Active", assignedAt: "2025-08-01" },
  "Xiangkhouang": { name: "Phonesavanh Sayalath", email: "phonesavanh.xiang@smartwaste.gov.la", phone: "+856 61 212032", status: "Active", assignedAt: "2024-11-12" }
};

// Generates database records unique to each Laos province
export function generateProvinceDatabase(province: LaosProvince, defaultData: {
  customers: Customer[];
  leads: SalesLead[];
  transactions: Transaction[];
  employees: Employee[];
  vehicles: Vehicle[];
  routes: Route[];
  jobs: Job[];
  landfillLogs: LandfillLog[];
  recyclingLogs: RecyclingLog[];
  inventoryItems: InventoryItem[];
}): ProvincialData {
  const admin = INITIAL_PROVINCIAL_ADMINS[province];

  // For Vientiane Capital, we preserve the rich default mockup database directly so we do not lose anything!
  if (province === "Vientiane Capital (Prefecture)") {
    // Return default records but filter out HCMC and Bangkok customers so this database is strictly Laos!
    return {
      customers: defaultData.customers.filter(c => c.address.includes('Laos')),
      leads: defaultData.leads.filter(l => l.email.includes('.la') || l.company.includes('Lao')),
      transactions: defaultData.transactions.filter(t => t.description.toLowerCase().includes('vientiane') || t.category.includes('Lao') || t.amount === 18500),
      employees: defaultData.employees,
      vehicles: defaultData.vehicles,
      routes: defaultData.routes,
      jobs: defaultData.jobs,
      landfillLogs: defaultData.landfillLogs,
      recyclingLogs: defaultData.recyclingLogs,
      inventoryItems: defaultData.inventoryItems,
      admin
    };
  }

  // Otherwise, create high-fidelity provincial records!
  const provinceCleanName = province.split(' (')[0]; // strip notes
  
  // Custom Customers
  const customers: Customer[] = [
    {
      id: `CUST-${provinceCleanName.substring(0, 3).toUpperCase()}-101`,
      name: `${provinceCleanName} Municipal Sanitation Board`,
      type: 'Government',
      address: `Main Administrative Quarter, ${provinceCleanName}, Lao PDR`,
      lat: 16.5 + Math.random() * 2,
      lng: 101.5 + Math.random() * 2,
      phone: admin.phone,
      email: `contact@${provinceCleanName.toLowerCase().replace(/\s+/g, '')}.gov.la`,
      contractDetails: `Consolidated waste services contract covering primary provincial districts & municipal offices.`,
      contractStart: '2025-01-01',
      contractEnd: '2029-12-31',
      servicePackage: 'Custom Enterprise',
      monthlyBilling: 9500 + Math.floor(Math.random() * 8000),
      outstandingDebt: Math.random() > 0.4 ? 12000 : 0,
      wasteVolume: 120 + Math.floor(Math.random() * 180),
      wasteType: 'Municipal',
      satisfactionScore: 4.1 + Number((Math.random() * 0.8).toFixed(1)),
    },
    {
      id: `CUST-${provinceCleanName.substring(0, 3).toUpperCase()}-102`,
      name: `${provinceCleanName} Eco Agro-Disposal Hub`,
      type: 'Commercial',
      address: `Industrial Bypass Road, ${provinceCleanName}, Lao PDR`,
      lat: 16.5 + Math.random() * 2,
      lng: 101.5 + Math.random() * 2,
      phone: admin.phone.replace('39', '44'),
      email: `operations@${provinceCleanName.toLowerCase().replace(/\s+/g, '')}eco.la`,
      contractDetails: `Bi-weekly commercial cardboard extraction and bulk organic residue sorting.`,
      contractStart: '2024-05-15',
      contractEnd: '2027-05-14',
      servicePackage: 'Standard',
      monthlyBilling: 3400 + Math.floor(Math.random() * 2000),
      outstandingDebt: Math.random() > 0.5 ? 4500 : 0,
      wasteVolume: 45 + Math.floor(Math.random() * 60),
      wasteType: 'Organic',
      satisfactionScore: 4.3,
    }
  ];

  // Custom Leads
  const leads: SalesLead[] = [
    {
      id: `LEAD-${provinceCleanName.substring(0, 3).toUpperCase()}-501`,
      name: `${admin.name.split(' ')[0]}'s Deputy Liaison`,
      company: `${provinceCleanName} Beverages & Distillers`,
      email: `procurement@${provinceCleanName.toLowerCase().replace(/\s+/g, '')}brew.la`,
      phone: admin.phone,
      value: 45000 + Math.floor(Math.random() * 50000),
      stage: 'Proposal',
      source: 'Referral',
      createdAt: '2026-06-20',
    }
  ];

  // Custom Employees
  const employees: Employee[] = [
    {
      id: `EMP-${provinceCleanName.substring(0, 3).toUpperCase()}-001`,
      name: `${admin.name} (Admin)`,
      position: `Provincial Director & Admin`,
      department: 'Management',
      salary: 3500,
      attendanceRate: 99.4,
      leaveDaysTaken: 0,
      safetyTrainingCompleted: true,
      certifications: ['National Environmental Compliance Lead', 'Disaster Control Tier 2'],
      licenseExpiry: '2029-04-12',
      certificationExpiry: '2027-12-31',
      status: admin.status === 'Active' ? 'Active' : 'Suspended',
    },
    {
      id: `EMP-${provinceCleanName.substring(0, 3).toUpperCase()}-002`,
      name: `Somsack Phouminh`,
      position: `Provincial Field Supervisor`,
      department: 'Operations',
      salary: 1900,
      attendanceRate: 97.2,
      leaveDaysTaken: 3,
      safetyTrainingCompleted: true,
      certifications: ['Hazardous Handling Cert', 'First Aid'],
      licenseExpiry: '2028-06-20',
      certificationExpiry: '2027-01-15',
      status: 'Active',
    }
  ];

  // Custom Vehicles
  const vehicles: Vehicle[] = [
    {
      id: `TRUCK-${provinceCleanName.substring(0, 3).toUpperCase()}-01`,
      plateNumber: `${provinceCleanName.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 8999)}`,
      type: 'Garbage Truck',
      fuelType: 'Diesel',
      capacity: 8,
      driverAssignment: 'Somsack Phouminh',
      fuelLevel: 85,
      status: 'Available',
      nextMaintenance: '2026-08-10',
      totalKm: 42100,
      lastOdometerUpdate: '2026-07-15',
    }
  ];

  // Custom Routes
  const routes: Route[] = [
    {
      id: `RTE-${provinceCleanName.substring(0, 3).toUpperCase()}-701`,
      name: `${provinceCleanName} Core Circle Sweeps`,
      driverId: 'EMP-003',
      vehicleId: `TRK-${provinceCleanName.substring(0, 3).toUpperCase()}-301`,
      stops: [`${provinceCleanName} Government Quarter`, `${provinceCleanName} Local Bazaar`],
      totalDistance: 22.4,
      estimatedDuration: 135,
      startLocation: `${provinceCleanName} Logistics Depot`,
      endLocation: `${provinceCleanName} Local Landfill Cell`,
      fuelEstimated: 28,
      optimized: true,
      status: 'Active',
    }
  ];

  // Custom Jobs
  const jobs: Job[] = [
    {
      id: `JOB-${provinceCleanName.substring(0, 3).toUpperCase()}-9001`,
      title: 'Municipal Central Block Sweep',
      type: 'Waste Collection',
      status: 'In Progress',
      customerId: 'CUST-104',
      customerName: `${provinceCleanName} Municipal Sanitation Board`,
      address: `${provinceCleanName} Government Zone`,
      assignedTeam: 'Somsack Phouminh',
      priority: 'High',
      createdAt: '2026-07-15T08:00:00Z',
      notes: 'Focus on government administrative block refuse.',
    }
  ];

  // Custom Landfill Logs
  const landfillLogs: LandfillLog[] = [
    {
      id: `LFL-${provinceCleanName.substring(0, 3).toUpperCase()}-8001`,
      timestamp: '2026-07-15 09:34',
      truckId: `TRK-${provinceCleanName.substring(0, 3).toUpperCase()}-301`,
      driverName: 'Bounmy Sisoulith',
      wasteType: 'Municipal Solid Waste',
      weightIn: 18.2,
      weightOut: 12.8,
      netWeight: 5.4,
      cellLocation: 'Cell 4B',
      leachateLevel: 4.2,
      methanePpm: 240,
    }
  ];

  // Custom Recycling Logs
  const recyclingLogs: RecyclingLog[] = [
    {
      id: `RECY-${provinceCleanName.substring(0, 3).toUpperCase()}-8001`,
      date: '2026-07-15',
      plasticTons: 1.2,
      paperTons: 0.8,
      metalTons: 0.5,
      glassTons: 0.3,
      organicTons: 1.8,
      baleInventoryCount: {
        plastic: 12,
        paper: 8,
        metal: 4
      },
      revenueGenerated: 1450,
    }
  ];

  // Standard Inventory items modified
  const inventoryItems: InventoryItem[] = defaultData.inventoryItems.map(item => ({
    ...item,
    quantity: Math.floor(item.quantity * (0.3 + Math.random() * 0.7)),
  }));

  // Initial Financial Transactions
  const transactions: Transaction[] = [
    {
      id: `TX-${provinceCleanName.substring(0, 3).toUpperCase()}-2001`,
      date: '2026-07-01',
      type: 'Revenue',
      category: 'Municipal Collections',
      account: 'Accounts Receivable',
      description: `${provinceCleanName} Government monthly collection settlement`,
      amount: customers[0].monthlyBilling,
      department: 'Collection',
    },
    {
      id: `TX-${provinceCleanName.substring(0, 3).toUpperCase()}-2002`,
      date: '2026-07-05',
      type: 'Expense',
      category: 'Fleet Fueling',
      account: 'Accounts Payable',
      description: `Fuel replenishment for TRUCK-${provinceCleanName.substring(0, 3).toUpperCase()}-01`,
      amount: 450,
      department: 'Fleet',
    }
  ];

  return {
    customers,
    leads,
    transactions,
    employees,
    vehicles,
    routes,
    jobs,
    landfillLogs,
    recyclingLogs,
    inventoryItems,
    admin
  };
}
