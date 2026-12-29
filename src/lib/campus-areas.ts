
export type CampusArea = {
  id: string;
  name: string;
  category: string;
};

export const CAMPUS_AREAS: CampusArea[] = [
  // Academic
  { id: "apj_complex", name: "APJ Complex", category: "academic" },
  { id: "block_4", name: "Block-4", category: "academic" },
  { id: "block_5", name: "Block-5", category: "academic" },
  { id: "block_6", name: "Block-6", category: "academic" },
  { id: "cbt_block", name: "CBT Block", category: "academic" },
  { id: "clinic", name: "Clinic", category: "academic" },
  { id: "f_tech_block", name: "F.Tech Block", category: "academic" },
  { id: "smart_block", name: "Smart Block", category: "academic" },
  { id: "workshops", name: "Workshops", category: "academic" },

  // Administration
  { id: "admin_block", name: "Admin Block", category: "administration" },
  { id: "guest_house", name: "Guest House", category: "administration" },
  { id: "hydroponics_facility", name: "Hydroponics Facility", category: "administration" },
  { id: "library", name: "Library", category: "administration" },
  { id: "tnp", name: "TNP", category: "administration" },

  // Campus paths
  { id: "academic_block_roads", name: "Academic Block Roads", category: "campus_paths" },
  { id: "apj_student_centre_path", name: "APJ–Student Centre Path", category: "campus_paths" },
  { id: "hostel_roads", name: "Hostel Roads", category: "campus_paths" },
  { id: "library_sports_path", name: "Library–Sports Path", category: "campus_paths" },
  { id: "main_gate_admin_path", name: "Main Gate–Admin Path", category: "campus_paths" },
  { id: "other_campus_path", name: "Other Campus Path", category: "campus_paths" },
  { id: "tnp_sports_path", name: "TNP–Sports Path", category: "campus_paths" },

  // Entry and parking
  { id: "main_gate", name: "Main Gate", category: "entry_parking" },
  { id: "north_gate", name: "North Gate", category: "entry_parking" },
  { id: "parking_area", name: "Parking Area", category: "entry_parking" },

  // Hostels
  { id: "alaknanda_hostel", name: "Alaknanda Hostel", category: "hostel" },
  { id: "aryabhata_hostel", name: "Aryabhata Hostel", category: "hostel" },
  { id: "bhaskar_hostel", name: "Bhaskar Hostel", category: "hostel" },
  { id: "jc_bose_hostel", name: "JC Bose Hostel", category: "hostel" },
  { id: "kaveri_hostel", name: "Kaveri Hostel", category: "hostel" },
  { id: "raman_hostel", name: "Raman Hostel", category: "hostel" },
  { id: "ramanujan_hostel", name: "Ramanujan Hostel", category: "hostel" },
  { id: "saraswati_hostel", name: "Saraswati Hostel", category: "hostel" },

  // Other
  { id: "other_cant_identify", name: "Other / Can’t Identify", category: "other" },

  // Recreation
  { id: "flag_area", name: "Flag Area", category: "recreation" },
  { id: "moksha_ground", name: "Moksha Ground", category: "recreation" },
  { id: "nescii_lawns_1", name: "NESCII Lawns I", category: "recreation" },
  { id: "nescii_lawns_2", name: "NESCII Lawns II", category: "recreation" },
  { id: "sports_ground", name: "Sports Ground", category: "recreation" },
  { id: "tnp_park", name: "TNP Park", category: "recreation" },

  // Student and common areas
  { id: "amul_ground", name: "Amul Ground", category: "student_common" },
  { id: "gym", name: "Gym", category: "student_common" },
  { id: "mother_dairy", name: "Mother Dairy", category: "student_common" },
  { id: "nescafe", name: "Nescafe", category: "student_common" },
  { id: "sac", name: "SAC", category: "student_common" },
  { id: "stationery", name: "Stationery", category: "student_common" },
  { id: "student_centre", name: "Student Centre", category: "student_common" },
];
