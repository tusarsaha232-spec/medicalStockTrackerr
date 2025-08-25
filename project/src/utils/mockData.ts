// Mock database for the prototype
export interface Medicine {
  id: number;
  name: string;
  type: string;
  price: number;
  stock: number;
  expiryDate: string;
  manufactureDate?: string;
  description?: string;
  batchNumber?: string;
  manufacturer?: string;
  composition?: string;
  safetyInstructions?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  employeeId?: string;
  country?: string;
  state?: string;
  lastLogin?: string;
}

// Sample medicines data
export const mockMedicines: Medicine[] = [
  // Tablets
  { id: 1, name: "Paracetamol", type: "Tablet", price: 0.50, stock: 150, expiryDate: "2025-12-31", manufacturer: "PharmaCorp", description: "Pain reliever and fever reducer" },
  { id: 2, name: "Ibuprofen", type: "Tablet", price: 0.75, stock: 89, expiryDate: "2025-06-15", manufacturer: "MediPlus", description: "Anti-inflammatory pain reliever" },
  { id: 3, name: "Aspirin", type: "Tablet", price: 0.40, stock: 200, expiryDate: "2026-03-20", manufacturer: "HealthCare Ltd", description: "Blood thinner and pain reliever" },
  { id: 4, name: "Omeprazole", type: "Tablet", price: 1.20, stock: 45, expiryDate: "2025-08-10", manufacturer: "GastroMed", description: "Acid reducer for stomach problems" },
  { id: 5, name: "Metformin", type: "Tablet", price: 0.80, stock: 75, expiryDate: "2025-11-30", manufacturer: "DiabCare", description: "Diabetes medication" },

  // Capsules
  { id: 6, name: "Amoxicillin", type: "Capsule", price: 1.50, stock: 5, expiryDate: "2025-04-25", manufacturer: "AntiBio Inc", description: "Antibiotic for bacterial infections" },
  { id: 7, name: "Fluconazole", type: "Capsule", price: 2.00, stock: 30, expiryDate: "2025-09-12", manufacturer: "FungiCure", description: "Antifungal medication" },
  { id: 8, name: "Prednisolone", type: "Capsule", price: 1.80, stock: 0, expiryDate: "2025-07-08", manufacturer: "SteroCorp", description: "Anti-inflammatory steroid" },

  // Syrups
  { id: 9, name: "Cough Syrup", type: "Syrup", price: 3.50, stock: 25, expiryDate: "2025-05-18", manufacturer: "RespiraCare", description: "Relief for cough and cold" },
  { id: 10, name: "Iron Supplement", type: "Syrup", price: 4.00, stock: 40, expiryDate: "2025-10-22", manufacturer: "NutriMed", description: "Iron deficiency treatment" },
  { id: 11, name: "Vitamin D3", type: "Syrup", price: 5.20, stock: 8, expiryDate: "2025-06-30", manufacturer: "VitaPlus", description: "Vitamin D supplement" },

  // Injections
  { id: 12, name: "Insulin", type: "Injection", price: 15.00, stock: 12, expiryDate: "2025-08-15", manufacturer: "DiabCare", description: "Diabetes insulin injection" },
  { id: 13, name: "Morphine", type: "Injection", price: 25.00, stock: 3, expiryDate: "2025-12-01", manufacturer: "PainRelief Co", description: "Strong pain medication" },
  { id: 14, name: "Adrenaline", type: "Injection", price: 12.50, stock: 18, expiryDate: "2025-09-05", manufacturer: "EmergencyMed", description: "Emergency allergy treatment" },

  // Creams and Ointments
  { id: 15, name: "Hydrocortisone Cream", type: "Cream", price: 6.00, stock: 35, expiryDate: "2025-11-12", manufacturer: "DermaCare", description: "Skin inflammation treatment" },
  { id: 16, name: "Antibiotic Ointment", type: "Ointment", price: 4.50, stock: 7, expiryDate: "2025-07-28", manufacturer: "WoundHeal", description: "Prevents infection in cuts" },
  { id: 17, name: "Pain Relief Gel", type: "Gel", price: 8.20, stock: 22, expiryDate: "2025-10-15", manufacturer: "TopicalCare", description: "Topical pain relief" },

  // Eye/Ear Drops
  { id: 18, name: "Eye Drops", type: "Drops", price: 7.80, stock: 15, expiryDate: "2025-06-20", manufacturer: "OpthaCare", description: "Dry eyes treatment" },
  { id: 19, name: "Ear Drops", type: "Drops", price: 6.50, stock: 28, expiryDate: "2025-08-30", manufacturer: "AudioMed", description: "Ear wax removal" },

  // Inhalers
  { id: 20, name: "Asthma Inhaler", type: "Inhaler", price: 35.00, stock: 9, expiryDate: "2025-12-25", manufacturer: "RespiraCare", description: "Asthma relief medication" },

  // Additional medicines to reach 100
  { id: 21, name: "Cetirizine", type: "Tablet", price: 0.65, stock: 120, expiryDate: "2025-11-20", manufacturer: "AllergyFree", description: "Antihistamine for allergies" },
  { id: 22, name: "Loratadine", type: "Tablet", price: 0.80, stock: 95, expiryDate: "2025-09-18", manufacturer: "AllergyFree", description: "Non-drowsy allergy relief" },
  { id: 23, name: "Ranitidine", type: "Tablet", price: 1.10, stock: 55, expiryDate: "2025-07-12", manufacturer: "GastroMed", description: "Acid reducer" },
  { id: 24, name: "Simvastatin", type: "Tablet", price: 1.40, stock: 38, expiryDate: "2025-10-08", manufacturer: "CardioMed", description: "Cholesterol medication" },
  { id: 25, name: "Amlodipine", type: "Tablet", price: 0.90, stock: 67, expiryDate: "2025-12-15", manufacturer: "CardioMed", description: "Blood pressure medication" },

  // Continue with more medicines...
  { id: 26, name: "Multivitamin", type: "Tablet", price: 2.50, stock: 85, expiryDate: "2025-11-30", manufacturer: "VitaPlus", description: "Daily vitamin supplement" },
  { id: 27, name: "Calcium Carbonate", type: "Tablet", price: 1.20, stock: 4, expiryDate: "2025-08-22", manufacturer: "BoneCare", description: "Calcium supplement" },
  { id: 28, name: "Folic Acid", type: "Tablet", price: 0.45, stock: 110, expiryDate: "2025-06-18", manufacturer: "VitaPlus", description: "Folic acid supplement" },
  { id: 29, name: "Vitamin B12", type: "Tablet", price: 1.80, stock: 42, expiryDate: "2025-09-25", manufacturer: "VitaPlus", description: "B12 vitamin supplement" },
  { id: 30, name: "Zinc Sulfate", type: "Tablet", price: 0.85, stock: 73, expiryDate: "2025-11-05", manufacturer: "MineralCare", description: "Zinc supplement" },

  // Add more to reach 100 total medicines
  { id: 31, name: "Dextromethorphan", type: "Syrup", price: 4.20, stock: 19, expiryDate: "2025-07-30", manufacturer: "CoughCare", description: "Cough suppressant" },
  { id: 32, name: "Guaifenesin", type: "Syrup", price: 3.80, stock: 27, expiryDate: "2025-08-14", manufacturer: "RespiraCare", description: "Expectorant for mucus" },
  { id: 33, name: "Diphenhydramine", type: "Syrup", price: 5.50, stock: 6, expiryDate: "2025-06-08", manufacturer: "SleepAid", description: "Sleep aid and antihistamine" },
  { id: 34, name: "Acetaminophen", type: "Syrup", price: 4.80, stock: 33, expiryDate: "2025-10-12", manufacturer: "PainRelief Co", description: "Children's pain reliever" },
  { id: 35, name: "Ibuprofen", type: "Syrup", price: 5.20, stock: 21, expiryDate: "2025-11-28", manufacturer: "PainRelief Co", description: "Children's anti-inflammatory" },

  // Antibiotics
  { id: 36, name: "Azithromycin", type: "Tablet", price: 2.40, stock: 0, expiryDate: "2025-05-20", manufacturer: "AntiBio Inc", description: "Z-pack antibiotic" },
  { id: 37, name: "Cephalexin", type: "Capsule", price: 1.90, stock: 48, expiryDate: "2025-09-03", manufacturer: "AntiBio Inc", description: "Broad spectrum antibiotic" },
  { id: 38, name: "Clindamycin", type: "Capsule", price: 2.80, stock: 15, expiryDate: "2025-12-18", manufacturer: "AntiBio Inc", description: "Antibiotic for serious infections" },
  { id: 39, name: "Ciprofloxacin", type: "Tablet", price: 3.20, stock: 25, expiryDate: "2025-08-08", manufacturer: "AntiBio Inc", description: "Fluoroquinolone antibiotic" },
  { id: 40, name: "Doxycycline", type: "Capsule", price: 2.10, stock: 52, expiryDate: "2025-10-30", manufacturer: "AntiBio Inc", description: "Tetracycline antibiotic" },

  // Continue adding more medicines to reach 100...
  { id: 41, name: "Levothyroxine", type: "Tablet", price: 1.60, stock: 78, expiryDate: "2025-12-02", manufacturer: "ThyroCare", description: "Thyroid hormone replacement" },
  { id: 42, name: "Warfarin", type: "Tablet", price: 0.95, stock: 34, expiryDate: "2025-07-25", manufacturer: "CardioMed", description: "Blood thinner medication" },
  { id: 43, name: "Digoxin", type: "Tablet", price: 1.25, stock: 18, expiryDate: "2025-09-12", manufacturer: "CardioMed", description: "Heart rhythm medication" },
  { id: 44, name: "Furosemide", type: "Tablet", price: 0.75, stock: 91, expiryDate: "2025-11-18", manufacturer: "DuireticCare", description: "Water pill for fluid retention" },
  { id: 45, name: "Spironolactone", type: "Tablet", price: 1.35, stock: 44, expiryDate: "2025-08-28", manufacturer: "DuireticCare", description: "Potassium-sparing diuretic" },

  // Mental health medications
  { id: 46, name: "Sertraline", type: "Tablet", price: 2.80, stock: 29, expiryDate: "2025-10-05", manufacturer: "MindCare", description: "Antidepressant medication" },
  { id: 47, name: "Fluoxetine", type: "Capsule", price: 3.40, stock: 17, expiryDate: "2025-06-22", manufacturer: "MindCare", description: "SSRI antidepressant" },
  { id: 48, name: "Lorazepam", type: "Tablet", price: 1.80, stock: 8, expiryDate: "2025-12-08", manufacturer: "AnxietyCare", description: "Anti-anxiety medication" },
  { id: 49, name: "Alprazolam", type: "Tablet", price: 2.20, stock: 12, expiryDate: "2025-09-15", manufacturer: "AnxietyCare", description: "Fast-acting anxiety relief" },
  { id: 50, name: "Zolpidem", type: "Tablet", price: 3.60, stock: 23, expiryDate: "2025-11-12", manufacturer: "SleepAid", description: "Sleep medication" },

  // Diabetes medications
  { id: 51, name: "Glipizide", type: "Tablet", price: 1.40, stock: 56, expiryDate: "2025-08-18", manufacturer: "DiabCare", description: "Diabetes medication" },
  { id: 52, name: "Glyburide", type: "Tablet", price: 1.20, stock: 71, expiryDate: "2025-10-22", manufacturer: "DiabCare", description: "Blood sugar control" },
  { id: 53, name: "Pioglitazone", type: "Tablet", price: 2.60, stock: 31, expiryDate: "2025-07-15", manufacturer: "DiabCare", description: "Type 2 diabetes treatment" },
  { id: 54, name: "Sitagliptin", type: "Tablet", price: 4.80, stock: 19, expiryDate: "2025-12-28", manufacturer: "DiabCare", description: "DPP-4 inhibitor for diabetes" },

  // Pain medications
  { id: 55, name: "Tramadol", type: "Tablet", price: 1.90, stock: 0, expiryDate: "2025-06-12", manufacturer: "PainRelief Co", description: "Moderate pain reliever" },
  { id: 56, name: "Codeine", type: "Tablet", price: 2.40, stock: 14, expiryDate: "2025-09-20", manufacturer: "PainRelief Co", description: "Prescription pain medication" },
  { id: 57, name: "Hydrocodone", type: "Tablet", price: 3.80, stock: 7, expiryDate: "2025-11-08", manufacturer: "PainRelief Co", description: "Strong pain medication" },
  { id: 58, name: "Oxycodone", type: "Tablet", price: 4.20, stock: 5, expiryDate: "2025-08-03", manufacturer: "PainRelief Co", description: "Opioid pain medication" },

  // Topical medications
  { id: 59, name: "Clotrimazole Cream", type: "Cream", price: 7.20, stock: 28, expiryDate: "2025-12-15", manufacturer: "DermaCare", description: "Antifungal cream" },
  { id: 60, name: "Mupirocin Ointment", type: "Ointment", price: 9.80, stock: 16, expiryDate: "2025-07-08", manufacturer: "SkinCare", description: "Antibiotic ointment" },
  { id: 61, name: "Betamethasone Cream", type: "Cream", price: 8.50, stock: 22, expiryDate: "2025-10-18", manufacturer: "DermaCare", description: "Steroid cream for inflammation" },
  { id: 62, name: "Calamine Lotion", type: "Lotion", price: 4.60, stock: 39, expiryDate: "2025-11-25", manufacturer: "SkinCare", description: "Soothing skin lotion" },

  // Respiratory medications
  { id: 63, name: "Albuterol Inhaler", type: "Inhaler", price: 42.00, stock: 11, expiryDate: "2025-09-28", manufacturer: "RespiraCare", description: "Rescue inhaler for asthma" },
  { id: 64, name: "Budesonide Inhaler", type: "Inhaler", price: 65.00, stock: 6, expiryDate: "2025-12-12", manufacturer: "RespiraCare", description: "Steroid inhaler for asthma" },
  { id: 65, name: "Ipratropium Inhaler", type: "Inhaler", price: 38.00, stock: 8, expiryDate: "2025-08-25", manufacturer: "RespiraCare", description: "COPD inhaler medication" },

  // Gastrointestinal medications
  { id: 66, name: "Lansoprazole", type: "Capsule", price: 2.80, stock: 47, expiryDate: "2025-06-30", manufacturer: "GastroMed", description: "Proton pump inhibitor" },
  { id: 67, name: "Famotidine", type: "Tablet", price: 1.60, stock: 63, expiryDate: "2025-11-15", manufacturer: "GastroMed", description: "H2 blocker for acid reduction" },
  { id: 68, name: "Loperamide", type: "Tablet", price: 0.90, stock: 85, expiryDate: "2025-09-08", manufacturer: "GastroMed", description: "Anti-diarrheal medication" },
  { id: 69, name: "Bismuth Subsalicylate", type: "Liquid", price: 5.40, stock: 24, expiryDate: "2025-12-20", manufacturer: "GastroMed", description: "Stomach upset relief" },

  // Allergy medications
  { id: 70, name: "Fexofenadine", type: "Tablet", price: 1.40, stock: 72, expiryDate: "2025-07-18", manufacturer: "AllergyFree", description: "Non-drowsy antihistamine" },
  { id: 71, name: "Montelukast", type: "Tablet", price: 3.20, stock: 35, expiryDate: "2025-10-25", manufacturer: "AllergyFree", description: "Asthma and allergy medication" },
  { id: 72, name: "Chlorpheniramine", type: "Tablet", price: 0.55, stock: 98, expiryDate: "2025-08-15", manufacturer: "AllergyFree", description: "First-generation antihistamine" },

  // Hormonal medications
  { id: 73, name: "Estradiol", type: "Patch", price: 15.60, stock: 13, expiryDate: "2025-11-30", manufacturer: "HormoneCare", description: "Hormone replacement therapy" },
  { id: 74, name: "Testosterone Gel", type: "Gel", price: 89.00, stock: 3, expiryDate: "2025-09-12", manufacturer: "HormoneCare", description: "Testosterone replacement" },
  { id: 75, name: "Progesterone", type: "Capsule", price: 12.80, stock: 21, expiryDate: "2025-12-05", manufacturer: "HormoneCare", description: "Female hormone supplement" },

  // Eye/Ear medications
  { id: 76, name: "Latanoprost Eye Drops", type: "Drops", price: 28.40, stock: 9, expiryDate: "2025-06-28", manufacturer: "OpthaCare", description: "Glaucoma eye drops" },
  { id: 77, name: "Tobramycin Eye Drops", type: "Drops", price: 18.60, stock: 15, expiryDate: "2025-08-20", manufacturer: "OpthaCare", description: "Antibiotic eye drops" },
  { id: 78, name: "Ofloxacin Ear Drops", type: "Drops", price: 14.20, stock: 18, expiryDate: "2025-10-08", manufacturer: "AudioMed", description: "Antibiotic ear drops" },

  // Vaccines/Biologics (stored as injectable medications)
  { id: 79, name: "Hepatitis B Vaccine", type: "Injection", price: 45.00, stock: 2, expiryDate: "2025-12-31", manufacturer: "VaccineCorp", description: "Hepatitis B prevention" },
  { id: 80, name: "Influenza Vaccine", type: "Injection", price: 25.00, stock: 0, expiryDate: "2025-04-30", manufacturer: "VaccineCorp", description: "Seasonal flu vaccine" },

  // Antiviral medications
  { id: 81, name: "Oseltamivir", type: "Capsule", price: 8.40, stock: 26, expiryDate: "2025-11-22", manufacturer: "AntiViral Inc", description: "Flu treatment medication" },
  { id: 82, name: "Acyclovir", type: "Tablet", price: 2.60, stock: 41, expiryDate: "2025-07-12", manufacturer: "AntiViral Inc", description: "Herpes antiviral medication" },

  // Blood pressure medications
  { id: 83, name: "Lisinopril", type: "Tablet", price: 0.80, stock: 94, expiryDate: "2025-09-18", manufacturer: "CardioMed", description: "ACE inhibitor for blood pressure" },
  { id: 84, name: "Losartan", type: "Tablet", price: 1.20, stock: 68, expiryDate: "2025-11-08", manufacturer: "CardioMed", description: "ARB for blood pressure" },
  { id: 85, name: "Metoprolol", type: "Tablet", price: 1.40, stock: 51, expiryDate: "2025-12-22", manufacturer: "CardioMed", description: "Beta blocker for heart conditions" },

  // Supplements and vitamins
  { id: 86, name: "Fish Oil", type: "Capsule", price: 3.80, stock: 77, expiryDate: "2025-10-15", manufacturer: "NutriMed", description: "Omega-3 fatty acid supplement" },
  { id: 87, name: "Probiotics", type: "Capsule", price: 8.60, stock: 32, expiryDate: "2025-06-25", manufacturer: "DigestCare", description: "Digestive health supplement" },
  { id: 88, name: "Melatonin", type: "Tablet", price: 2.40, stock: 59, expiryDate: "2025-08-30", manufacturer: "SleepAid", description: "Natural sleep aid" },

  // Antifungal medications
  { id: 89, name: "Terbinafine", type: "Tablet", price: 4.60, stock: 23, expiryDate: "2025-09-15", manufacturer: "FungiCure", description: "Oral antifungal medication" },
  { id: 90, name: "Nystatin", type: "Liquid", price: 7.80, stock: 17, expiryDate: "2025-11-28", manufacturer: "FungiCure", description: "Oral thrush treatment" },

  // Emergency medications
  { id: 91, name: "EpiPen", type: "Injection", price: 120.00, stock: 4, expiryDate: "2025-12-15", manufacturer: "EmergencyMed", description: "Emergency allergy treatment" },
  { id: 92, name: "Naloxone", type: "Injection", price: 38.00, stock: 6, expiryDate: "2025-10-30", manufacturer: "EmergencyMed", description: "Opioid overdose reversal" },

  // Muscle relaxants
  { id: 93, name: "Cyclobenzaprine", type: "Tablet", price: 1.80, stock: 37, expiryDate: "2025-08-08", manufacturer: "MuscleCare", description: "Muscle relaxant medication" },
  { id: 94, name: "Baclofen", type: "Tablet", price: 2.20, stock: 28, expiryDate: "2025-12-18", manufacturer: "MuscleCare", description: "Muscle spasticity treatment" },

  // Anti-seizure medications
  { id: 95, name: "Phenytoin", type: "Capsule", price: 1.60, stock: 45, expiryDate: "2025-07-22", manufacturer: "NeuroCare", description: "Seizure prevention medication" },
  { id: 96, name: "Lamotrigine", type: "Tablet", price: 3.40, stock: 19, expiryDate: "2025-09-30", manufacturer: "NeuroCare", description: "Epilepsy and mood stabilizer" },

  // Final medicines to reach 100
  { id: 97, name: "Allopurinol", type: "Tablet", price: 1.10, stock: 64, expiryDate: "2025-11-12", manufacturer: "GoutCare", description: "Gout prevention medication" },
  { id: 98, name: "Colchicine", type: "Tablet", price: 2.80, stock: 16, expiryDate: "2025-06-18", manufacturer: "GoutCare", description: "Gout attack treatment" },
  { id: 99, name: "Hydroxychloroquine", type: "Tablet", price: 1.90, stock: 33, expiryDate: "2025-10-05", manufacturer: "RheumatoCare", description: "Antimalarial and autoimmune treatment" },
  { id: 100, name: "Methotrexate", type: "Tablet", price: 2.60, stock: 7, expiryDate: "2025-12-08", manufacturer: "RheumatoCare", description: "Immunosuppressive medication" }
];

export const mockUsers: User[] = [
  { id: 1, name: "John Smith", email: "john@pharma.com", phone: "+1-555-0101", role: "Manager", employeeId: "EMP001", country: "USA", state: "California", lastLogin: "2024-12-30 09:15:00" },
  { id: 2, name: "Sarah Johnson", email: "sarah@medstore.com", phone: "+1-555-0102", role: "Employee", employeeId: "EMP002", country: "USA", state: "New York", lastLogin: "2024-12-30 08:30:00" },
  { id: 3, name: "Mike Davis", email: "mike@healthcare.com", phone: "+1-555-0103", role: "Admin", employeeId: "EMP003", country: "Canada", state: "Ontario", lastLogin: "2024-12-30 07:45:00" }
];

// Utility functions
export const getMedicineById = (id: number): Medicine | undefined => {
  return mockMedicines.find(medicine => medicine.id === id);
};

export const getMedicinesByName = (name: string): Medicine[] => {
  return mockMedicines.filter(medicine => 
    medicine.name.toLowerCase().includes(name.toLowerCase())
  );
};

export const getExpiringMedicines = (days: number = 14): Medicine[] => {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + days);
  
  return mockMedicines.filter(medicine => {
    const expiryDate = new Date(medicine.expiryDate);
    return expiryDate <= futureDate;
  });
};

export const getLowStockMedicines = (threshold: number = 10): Medicine[] => {
  return mockMedicines.filter(medicine => medicine.stock < threshold);
};

export const getMedicinesSuggestions = (query: string): string[] => {
  if (!query || query.length < 2) return [];
  
  const suggestions = mockMedicines
    .filter(medicine => 
      medicine.name.toLowerCase().startsWith(query.toLowerCase())
    )
    .map(medicine => medicine.name)
    .slice(0, 5);
    
  return suggestions;
};

export const generateMockBusinessData = () => {
  const data = [];
  const types = ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Cream'];
  const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const dayData = {
      date: date.toISOString().split('T')[0],
      tablet: Math.floor(Math.random() * 50) + 10,
      capsule: Math.floor(Math.random() * 30) + 5,
      syrup: Math.floor(Math.random() * 20) + 3,
      injection: Math.floor(Math.random() * 15) + 2,
      cream: Math.floor(Math.random() * 25) + 5,
    };
    
    data.push(dayData);
  }
  
  return data;
};