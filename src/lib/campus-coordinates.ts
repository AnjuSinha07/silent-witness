export type CampusCoordinate = {
  lat: number;
  lng: number;
  verified: boolean;
};

export const CAMPUS_COORDINATES: Record<string, CampusCoordinate> = {
  academic_block_roads: { lat: 28.610033, lng: 77.037892, verified: false },
  admin_block: { lat: 28.609814, lng: 77.037004, verified: false },
  alaknanda_hostel: { lat: 28.608039, lng: 77.039622, verified: false },
  amul_ground: { lat: 28.611712, lng: 77.036120, verified: false },
  apj_complex: { lat: 28.611964, lng: 77.037037, verified: false },
  aryabhata_hostel: { lat: 28.612325, lng: 77.035360, verified: false },
  bhaskar_hostel: { lat: 28.612664, lng: 77.035586, verified: false },
  block_4: { lat: 28.609760, lng: 77.037603, verified: false },
  block_5: { lat: 28.609972, lng: 77.038460, verified: false },
  block_6: { lat: 28.610810, lng: 77.037726, verified: false },
  cbt_block: { lat: 28.609757, lng: 77.038107, verified: false },
  clinic: { lat: 28.611698, lng: 77.038598, verified: false },
  f_tech_block: { lat: 28.611371, lng: 77.039048, verified: false },
  flag_area: { lat: 28.609712, lng: 77.036474, verified: false },
  guest_house: { lat: 28.608171, lng: 77.038177, verified: false },
  gym: { lat: 28.610438, lng: 77.039409, verified: false },
  jc_bose_hostel: { lat: 28.613572, lng: 77.034395, verified: false },
  kaveri_hostel: { lat: 28.613715, lng: 77.038303, verified: false },
  library: { lat: 28.610323, lng: 77.038989, verified: true },
  main_gate: { lat: 28.608482, lng: 77.035253, verified: false },
  moksha_ground: { lat: 28.610629, lng: 77.036752, verified: false },
  nescii_lawns_1: { lat: 28.610107, lng: 77.035962, verified: false },
  nescii_lawns_2: { lat: 28.609430, lng: 77.038056, verified: false },
  north_gate: { lat: 28.613213, lng: 77.033652, verified: false },
  parking_area: { lat: 28.610266, lng: 77.036243, verified: false },
  raman_hostel: { lat: 28.613278, lng: 77.035251, verified: false },
  ramanujan_hostel: { lat: 28.613004, lng: 77.034929, verified: false },
  sac: { lat: 28.610312, lng: 77.039370, verified: false },
  saraswati_hostel: { lat: 28.607391, lng: 77.039630, verified: false },
  smart_block: { lat: 28.612052, lng: 77.037804, verified: false },
  sports_ground: { lat: 28.608875, lng: 77.040929, verified: false },
  stationery: { lat: 28.612326, lng: 77.037389, verified: false },
  student_centre: { lat: 28.611639, lng: 77.036910, verified: false },
  tnp: { lat: 28.608583, lng: 77.039605, verified: false },
  tnp_sports_path: { lat: 28.609755, lng: 77.040351, verified: false },
  workshops: { lat: 28.612148, lng: 77.038983, verified: false },
};