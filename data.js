// ==========================================
// 1. STAFF DIRECTORY (Full Names)
// ==========================================
const staffList = {
    "MRK":  "Dr. M. Ramesh Kumar",
    "MSR":  "Dr. M. Sundara Rajan",
    "VAT":  "Dr. V. Asaithambi",
    "RTS":  "Dr. R. Thirumalai Selvi",
    "RK":   "Dr. R. Kalaimagal",
    "ANS":  "Dr. A.N. Swaminathan",
    "VR":   "Dr. V. Ramya",
    "MSK":  "Dr. M. Suriakala",
    "TT-I": "Tamil Staff (I Year)",
    "ET-I": "English Staff (I Year)",
    "TT-II": "Tamil Staff (II Year)",
    "ET-II": "English Staff (II Year)",
    "":     "Staff Not Assigned" // Fallback for empty brackets
};

// ==========================================
// 2. SUBJECTS DIRECTORY (Full Forms)
// ==========================================
const subjectList = {
    "PSEC-I":   "Professional Skill Enhancement Course - I",
    "PSEC-III": "Professional Skill Enhancement Course - III",
    "IOT":      "Internet of Things",
    "IOTA":     "Internet of Things & Applications",
    "AJP":      "Advanced Java Programming",
    "AJP-LAB":  "Advanced Java Programming Practical",
    "WS":       "Web Services",
    "WS-LAB":   "Web Services Practical",
    "RPA":      "Robotic Process Automation",
    "PROJ":     "Project Work",
    "SEC-II":   "Skill Enhancement Course - II",
    "SEC-III":  "Skill Enhancement Course - III",
    "SEC-V":    "Skill Enhancement Course - V",
    "SEC-VI":   "Skill Enhancement Course - VI",
    "SEC-VIII": "Skill Enhancement Course - VIII",
    "DE":       "Digital Electronics",
    "DSA":      "Data Structures & Algorithms",
    "DSA-LAB":  "Data Structures & Algorithms Practical",
    "TAM-I":    "Tamil - I",
    "ENG-I":    "English - I",
    "TAM-II":   "Tamil - II",
    "ENG-II":   "English - II",
    "EVS":      "Environmental Studies",
    "JP":       "Java Programming",
    "JP-LAB":   "Java Programming Practical",
    "CC":       "Cloud Computing",
    ".NET":     ".NET Programming",
    ".NET-LAB": ".NET Programming Practical",
    "CN":       "Computer Networks",
    "DMW":      "Data Mining & Warehousing",
    "PYN-LAB":  "Python Practical",
    "RMT":      "Resource Management Techniques",
    "AOS":      "Advanced Operating Systems"
};

// ==========================================
// 3. CALENDAR CONFIGURATION (The simple comma method)
// ==========================================
// Rule:
// - Just list comma separated values for all days in the month (Day 1 to 31).
// - "I", "II", "III" for day orders.
// - "-" for normal holidays (e.g., weekends).
// - "Order|Event" or "-|Event" for special days (e.g., "-|Independence Day").
// ==========================================
// 3. FULL ACADEMIC CALENDAR (July 2026 to April 2027)
// ==========================================
const calendarConfig = {
    // ஜூலை 2026
    "2026-07": {
        baseWorkingDays: 11, // ஜூலை 1-ஆம் தேதி 12-வது நாளாக தொடங்குகிறது
        days: [
            "VI|வகுப்புகள் தொடக்கம்", "I", "II", "-", "-",
            "III", "IV", "V", "VI", "I",
            "-", "-", "II", "III", "IV",
            "V", "VI", "-", "-", "I",
            "II", "III", "IV", "V", "-",
            "-", "VI", "I", "II", "III", "IV"
        ]
    },
    // ஆகஸ்ட் 2026
    "2026-08": {
        baseWorkingDays: 34, 
        days: [
            "-", "-", "V|அகமதிப்பீடு தேர்வு II & III UG & II PG", "VI", "I", 
            "II", "III", "-", "-", "IV", 
            "V", "VI", "I", "II", "-|சுதந்திர தினம் - விடுமுறை", 
            "-", "III|அகமதிப்பீட்டு தேர்வு I UG", "IV", "V", "VI", 
            "I", "-", "-", "II", "III", 
            "-|ஓணம், மிலாது நபி - விடுமுறை", "IV", "V", "-", "-", "VI"
        ]
    },
    // செப்டம்பர் 2026
    "2026-09": {
        baseWorkingDays: 54, 
        days: [
            "I", "II", "III", "-|கிருஷ்ணஜெயந்தி - விடுமுறை", "-", "-", "IV", "V", "VI", "I", 
            "II", "-", "-", "-|விநாயகர் சதுர்த்தி - விடுமுறை", "III", "IV", "V", "VI", "-", "-", 
            "I|அகமதிப்பீடு தேர்வு-2", "II", "III", "IV", "V", "-", "-", "VI", "I", "II"
        ]
    },
    // அக்டோபர் 2026
    "2026-10": {
        baseWorkingDays: 74, 
        days: [
            "III", "-|காந்தி ஜெயந்தி - விடுமுறை", "-", "-", "IV", 
            "V|END SEMESTER PRACTICAL", "VI", "I", "II", "-", 
            "-", "III", "IV", "V", "VI|மாதிரித் தேர்வு தொடக்கம்", 
            "I", "-", "-", "-|சரஸ்வதி பூஜை - விடுமுறை", "-|விஜயதசமி - விடுமுறை", 
            "II", "III", "IV", "-", "-", 
            "V", "VI", "I|முதல் பருவம் - நிறைவு வேலை நாள்", "-", "-|பருவத் தேர்வுகள் தொடக்கம்", "-"
        ]
    },
    // நவம்பர் 2026
    "2026-11": {
        baseWorkingDays: 0, // இரண்டாம் பருவம் (Even Semester) தொடக்கம்
        days: [
            "-", "-", "-", "-", "-", "-", "-", "-", "-", "-",
            "-", "-", "-", "-", "-", "-", "-", "-", "-", "-",
            "-", "-", "I|கல்லூரி திறக்கும் நாள்", "II", "III", "IV", "V", "-", "-", "VI"
        ]
    },
    // டிசம்பர் 2026
    "2026-12": {
        baseWorkingDays: 6,
        days: [
            "I", "II", "III", "IV", "-", "-", "V", "VI", "I", "II", 
            "III", "-", "-", "IV", "V", "VI", "I", "II", "-", "-", 
            "III", "IV", "V", "VI", "-|கிறிஸ்துமஸ் - விடுமுறை", "-", "-", "I", "II", "III", "IV"
        ]
    },
    // ஜனவரி 2027
    "2027-01": {
        baseWorkingDays: 28,
        days: [
            "-|ஆங்கிலப் புத்தாண்டு - விடுமுறை", "-", "-", "V", "VI|அகமதிப்பீடு தேர்வு -1", 
            "I", "II", "III", "-", "-", 
            "IV", "V", "VI", "-|போகிப் பண்டிகை", "-|பொங்கல்", 
            "-|உழவர் திருநாள்", "-", "I", "II", "III", 
            "IV", "-|தைப்பூசம் - விடுமுறை", "-", "-", "V", 
            "-|குடியரசு தினம் - விடுமுறை", "VI", "I", "II", "-", "-"
        ]
    },
    // பிப்ரவரி 2027
    "2027-02": {
        baseWorkingDays: 44,
        days: [
            "III", "IV", "V", "VI", "I", "-", "-", "II", "III", "IV", 
            "V", "VI", "-", "-", "I", "II", "III", "IV", "V", "-", 
            "-", "VI", "I", "II", "III", "IV", "-", "-"
        ]
    },
    // மார்ச் 2027
    "2027-03": {
        baseWorkingDays: 64,
        days: [
            "V", "VI", "I", "II", "III", "-", "-", "IV", "V", "-|ரம்ஜான் - விடுமுறை", 
            "VI|செய்முறைத்தேர்வு தொடக்கம்", "I", "-", "-", "II", 
            "III", "IV", "V", "VI", "-", 
            "-", "I", "II", "III", "IV", 
            "-|புனித வெள்ளி - விடுமுறை", "-", "-", "V", "VI", "I"
        ]
    },
    // ஏப்ரல் 2027
    "2027-04": {
        baseWorkingDays: 85,
        days: [
            "II", "III", "-", "-", "IV", "V", "VI", "-|தெலுங்கு வருடப்பிறப்பு - விடுமுறை", "I|கல்லூரி கடைசி வேலை நாள்", "-", 
            "-", "-", "-", "-|தமிழ் வருடப்பிறப்பு - விடுமுறை", "-", 
            "-", "-", "-", "-|மகாவீர் ஜெயந்தி - விடுமுறை", "-", 
            "-|பருவத் தேர்வுகள் தொடக்கம்", "-", "-", "-", "-", 
            "-", "-", "-", "-", "-"
        ]
    }
};

// ==========================================
// 4. TIMETABLE CONFIGURATION (Even Semester 2026-27)
// ==========================================
const timeTableConfig = {
    "I": {
        "I BSc":   ["DE(RK)", "SEC-III(VAT)", "DSA(VR)", "TAM-I(TT-I)", "ENG-I(ET-I)"],
        "II BSc":  ["SEC-V(MSK)", "EVS(MSR)", "JP(VAT)", "ENG-II(ET-II)", "TAM-II(TT-II)"],
        "III BSc": ["IOTA(RTS)", "SEC-VIII(VR)", "CC(MSR)", ".NET(MSK)", "CN(MRK)"],
        "I MSc":   ["IOT(VAT)", "PSEC-I(RTS)", "AJP-LAB(RK)", "AJP-LAB(RK)", "AJP(RK)"],
        "II MSc":  ["WS-LAB(ANS)", "WS-LAB(ANS)", "WS-LAB(RTS)", "RPA(MSR)", "PROJ(ANS)"]
    },
    "II": {
        "I BSc":   ["DSA(VR)", "DE(RK)", "DSA(VR)", "TAM-I(TT-I)", "ENG-I(ET-I)"],
        "II BSc":  ["JP(VAT)", "RMT(ANS)", "SEC-VI(ANS)", "ENG-II(ET-II)", "TAM-II(TT-II)"],
        "III BSc": ["CC(MSR)", ".NET(MSK)", "CN(MRK)", ".NET(MSK)", "IOTA(RTS)"],
        "I MSc":   ["DMW(RTS)", "PSEC-I(RTS)", "AJP-LAB(RTS)", "AJP-LAB(RTS)", "AJP(RK)"],
        "II MSc":  ["PROJ(MSK)", "WS(VR)", "RPA(MSR)", "PYN-LAB(MRK)", "PYN-LAB(MRK)"]
    },
    "III": {
        "I BSc":   ["DSA-LAB(VR)", "DSA-LAB(RTS)", "DSA-LAB(VR)", "TAM-I(TT-I)", "ENG-I(ET-I)"],
        "II BSc":  ["JP-LAB(VAT)", "JP-LAB(VAT)", "EVS(MSR)", "ENG-II(ET-II)", "TAM-II(TT-II)"],
        "III BSc": ["CC(MSR)", "CN(MRK)", "IOTA(RTS)", ".NET(MSK)", "CN(MRK)"],
        "I MSc":   ["AOS(MSK)", "AJP(RK)", "AOS(MSK)", "DMW(RTS)", "IOT(VAT)"],
        "II MSc":  ["PROJ(ANS)", "WS-LAB(ANS)", "WS-LAB(ANS)", "RPA(MSR)", "WS(VR)"]
    },
    "IV": {
        "I BSc":   ["DE(RK)", "DSA(VR)", "SEC-II(RK)", "TAM-I(TT-I)", "ENG-I(ET-I)"],
        "II BSc":  ["JP-LAB(VAT)", "JP-LAB(VAT)", "JP(VAT)", "ENG-II(ET-II)", "TAM-II(TT-II)"],
        "III BSc": [".NET(MSK)", "IOTA(RTS)", "SEC-VIII(VR)", ".NET-LAB(MSR)", ".NET-LAB(MSR)"],
        "I MSc":   ["AOS(ANS)", "AJP(RK)", "AOS(MSK)", "IOT(VAT)", "DMW(RTS)"],
        "II MSc":  ["RPA(MSR)", "WS(VR)", "PROJ(MSR)", "PROJ(ANS)", "PSEC-III(MRK)"]
    },
    "V": {
        "I BSc":   ["DE(RK)", "DSA-LAB(VR)", "DSA-LAB(VR)", "TAM-I(TT-I)", "ENG-I(ET-I)"],
        "II BSc":  ["RMT(ANS)", "SEC-VI(ANS)", "JP(VAT)", "ENG-II(ET-II)", "TAM-II(TT-II)"],
        "III BSc": ["CC(MSR)", ".NET(MSK)", "CN(MRK)", ".NET-LAB(MSK)", ".NET-LAB(MSK)"],
        "I MSc":   ["IOT(VAT)", "DMW(RTS)", "AJP-LAB(RK)", "AJP-LAB(RK)", "AJP(RK)"],
        "II MSc":  ["PSEC-III(MRK)", "WS(VR)", "PROJ(ANS)", "RPA(MSR)", "PROJ(MRK)"]
    },
    "VI": {
        "I BSc":   ["SEC-II(RK)", "SEC-III(VAT)", "DSA(VR)", "TAM-I(TT-I)", "ENG-I(ET-I)"],
        "II BSc":  ["JP(VAT)", "RMT(ANS)", "RMT(ANS)", "ENG-II(ET-II)", "TAM-II(TT-II)"],
        "III BSc": ["CC(MSR)", "IOTA(RTS)", ".NET-LAB(MSK)", ".NET-LAB(MSK)", "CN(MRK)"],
        "I MSc":   ["AJP(RK)", "AOS(MSK)", "IOT(VAT)", "AOS(ANS)", "DMW(RTS)"],
        "II MSc":  ["PYN-LAB(MRK)", "PYN-LAB(MRK)", "PYN-LAB(MRK)", "PROJ(MSR)", "WS(VR)"]
    }
};
