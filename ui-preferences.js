// Veyro Phase 3.3 — lightweight, no-API multilingual UI and theme switcher.
// Translates known interface strings only; never automatically translates user data.
const UI_TEXT = {
  "Block user": {"hi": "उपयोगकर्ता को ब्लॉक करें", "mr": "वापरकर्त्याला ब्लॉक करा"},
  "Unblock user": {"hi": "ब्लॉक हटाएँ", "mr": "ब्लॉक काढा"},
  "Cancel": {"hi": "रद्द करें", "mr": "रद्द करा"},
  "Load earlier messages": {"hi": "पुराने संदेश लोड करें", "mr": "आधीचे संदेश लोड करा"},
  "Retry failed message": {"hi": "असफल संदेश फिर भेजें", "mr": "अयशस्वी संदेश पुन्हा पाठवा"},
  "Today": {"hi": "आज", "mr": "आज"},
  "Yesterday": {"hi": "कल", "mr": "काल"},
  "Print offer": {"hi": "प्रस्ताव प्रिंट करें", "mr": "ऑफर प्रिंट करा"},
  "This conversation is closed because an account was deleted.": {"hi": "खाता हटाए जाने के कारण यह बातचीत बंद है।", "mr": "खाते हटवल्यामुळे हे संभाषण बंद झाले आहे."},
  "You blocked this user. Unblock them to send messages or offers.": {"hi": "आपने इस उपयोगकर्ता को ब्लॉक किया है। संदेश भेजने के लिए ब्लॉक हटाएँ।", "mr": "तुम्ही या वापरकर्त्याला ब्लॉक केले आहे. संदेश पाठवण्यासाठी ब्लॉक काढा."},
  "Blocking prevents new messages and work offers in either direction. Existing shared chats and offers remain available to their participants.": {"hi": "ब्लॉक करने से दोनों ओर से नए संदेश और प्रस्ताव रुकते हैं। पुराना साझा इतिहास बना रहता है।", "mr": "ब्लॉक केल्याने दोन्ही बाजूंनी नवीन संदेश आणि ऑफर थांबतात. जुना सामायिक इतिहास उपलब्ध राहतो."},
  "Verify your email": {"hi": "अपने ईमेल की पुष्टि करें", "mr": "तुमच्या ईमेलची पडताळणी करा"},
  "ACCOUNT SECURITY": {"hi": "खाता सुरक्षा", "mr": "खाते सुरक्षा"},
  "I've verified my email ↗": {"hi": "मैंने ईमेल सत्यापित कर लिया है ↗", "mr": "मी ईमेलची पडताळणी केली आहे ↗"},
  "Resend verification email": {"hi": "पुष्टि ईमेल दोबारा भेजें", "mr": "पडताळणी ईमेल पुन्हा पाठवा"},
  "New email/password accounts must verify their email. Google accounts and existing accounts are unaffected.": {"hi": "नए ईमेल/पासवर्ड खातों को ईमेल सत्यापित करना ज़रूरी है। Google और पुराने खातों पर प्रभाव नहीं पड़ेगा।", "mr": "नवीन ईमेल/पासवर्ड खात्यांना ईमेल पडताळणे आवश्यक आहे. Google आणि जुनी खाती अप्रभावित आहेत."},
  "Checking your account…": {"hi": "आपके खाते की जाँच हो रही है…", "mr": "तुमचे खाते तपासले जात आहे…"},
  "Sign out": {"hi": "साइन आउट करें", "mr": "साइन आउट करा"},
  "Check the inbox for": {"hi": "इनबॉक्स देखें", "mr": "इनबॉक्स तपासा"},
  "and open the Firebase verification link. Return here afterward.": {"hi": "और Firebase पुष्टि लिंक खोलें। उसके बाद यहाँ लौटें।", "mr": "आणि Firebase पडताळणी लिंक उघडा. त्यानंतर येथे परत या."},
  "Conversations": {"hi": "बातचीत", "mr": "संभाषणे"},
  "LIVE INBOX": {"hi": "लाइव इनबॉक्स", "mr": "थेट इनबॉक्स"},
  "Search chats": {"hi": "चैट खोजें", "mr": "चॅट शोधा"},
  "Choose a conversation": {"hi": "कोई बातचीत चुनें", "mr": "संभाषण निवडा"},
  "Select a chat, or start one from Explore Freelancers.": {"hi": "कोई चैट चुनें या फ्रीलांसर खोज से शुरू करें।", "mr": "चॅट निवडा किंवा फ्रीलान्सर शोधातून सुरू करा."},
  "Start a conversation": {"hi": "बातचीत शुरू करें", "mr": "संभाषण सुरू करा"},
  "Clients can message a published freelancer from Explore Freelancers. Replies will appear here instantly.": {"hi": "ग्राहक फ्रीलांसर खोज से संदेश भेज सकते हैं। जवाब यहाँ तुरंत दिखेंगे।", "mr": "क्लायंट्स फ्रीलान्सर शोधातून संदेश पाठवू शकतात. उत्तरे लगेच दिसतील."},
  "Write a message…": {"hi": "संदेश लिखें…", "mr": "संदेश लिहा…"},
  "Write a message": {"hi": "संदेश लिखें", "mr": "संदेश लिहा"},
  "Send ↗": {"hi": "भेजें ↗", "mr": "पाठवा ↗"},
  "+ Work offer": {"hi": "+ काम का प्रस्ताव", "mr": "+ कामाची ऑफर"},
  "Send a work offer": {"hi": "काम का प्रस्ताव भेजें", "mr": "कामाची ऑफर पाठवा"},
  "Close": {"hi": "बंद करें", "mr": "बंद करा"},
  "Client company/person name *": {"hi": "ग्राहक कंपनी/व्यक्ति का नाम *", "mr": "क्लायंट कंपनी/व्यक्तीचे नाव *"},
  "Amount to be paid (INR) *": {"hi": "भुगतान राशि (INR) *", "mr": "देय रक्कम (INR) *"},
  "Working days *": {"hi": "काम के दिन *", "mr": "कामाचे दिवस *"},
  "Work starts *": {"hi": "काम शुरू होने का समय *", "mr": "काम सुरू होण्याची वेळ *"},
  "Work ends *": {"hi": "काम समाप्त होने का समय *", "mr": "काम संपण्याची वेळ *"},
  "Time zone *": {"hi": "समय क्षेत्र *", "mr": "वेळ क्षेत्र *"},
  "Work description / deliverables *": {"hi": "काम का विवरण / डिलिवरेबल्स *", "mr": "कामाचे वर्णन / अपेक्षित काम *"},
  "Include what will be delivered so both people understand the offer.": {"hi": "क्या सौंपा जाएगा, यह लिखें ताकि दोनों पक्ष प्रस्ताव समझ सकें।", "mr": "काय सुपूर्द केले जाईल ते लिहा, जेणेकरून दोघांनाही ऑफर समजेल."},
  "Project deadline *": {"hi": "प्रोजेक्ट की अंतिम तारीख *", "mr": "प्रकल्पाची अंतिम मुदत *"},
  "Payment terms *": {"hi": "भुगतान की शर्तें *", "mr": "देयकाच्या अटी *"},
  "Choose payment terms": {"hi": "भुगतान की शर्तें चुनें", "mr": "देयकाच्या अटी निवडा"},
  "On project completion": {"hi": "प्रोजेक्ट पूरा होने पर", "mr": "प्रकल्प पूर्ण झाल्यावर"},
  "In agreed milestones": {"hi": "तय चरणों के अनुसार", "mr": "ठरलेल्या टप्प्यांनुसार"},
  "Weekly payments": {"hi": "साप्ताहिक भुगतान", "mr": "साप्ताहिक देयके"},
  "Before work begins": {"hi": "काम शुरू होने से पहले", "mr": "काम सुरू होण्यापूर्वी"},
  "Payment schedule / milestone details (required for milestones)": {"hi": "भुगतान का शेड्यूल / चरणों का विवरण (चरणों के लिए ज़रूरी)", "mr": "देयकाचे वेळापत्रक / टप्प्यांचा तपशील (टप्प्यांसाठी आवश्यक)"},
  "Work offers are recorded in Firestore. Sent offers cannot be edited; to change terms, cancel the pending offer and send a new one. This is not a legally verified signature or payment service.": {"hi": "काम के प्रस्ताव Firestore में दर्ज होते हैं। भेजे गए प्रस्ताव में बदलाव नहीं हो सकता; शर्तें बदलने के लिए लंबित प्रस्ताव रद्द करके नया भेजें। यह सत्यापित हस्ताक्षर या भुगतान सेवा नहीं है।", "mr": "कामाच्या ऑफर Firestore मध्ये नोंदवल्या जातात. पाठवलेली ऑफर बदलता येत नाही; अटी बदलण्यासाठी प्रलंबित ऑफर रद्द करून नवीन पाठवा. ही सत्यापित स्वाक्षरी किंवा पेमेंट सेवा नाही."},
  "Only clients send offers. Freelancers can accept or decline; clients may cancel pending offers.": {"hi": "केवल ग्राहक प्रस्ताव भेज सकते हैं। फ्रीलांसर स्वीकार या अस्वीकार कर सकते हैं; ग्राहक लंबित प्रस्ताव रद्द कर सकते हैं।", "mr": "फक्त क्लायंट ऑफर पाठवू शकतात. फ्रीलान्सर स्वीकारू किंवा नाकारू शकतात; क्लायंट प्रलंबित ऑफर रद्द करू शकतात."},
  "Describe the project, deliverables, and expected scope": {"hi": "प्रोजेक्ट, डिलिवरेबल्स और अपेक्षित काम का विवरण दें", "mr": "प्रकल्प, डिलिव्हरेबल्स आणि अपेक्षित कामाचे वर्णन करा"},
  "e.g. 50% after first draft, 50% on delivery": {"hi": "जैसे पहले ड्राफ्ट पर 50%, डिलिवरी पर 50%", "mr": "उदा. पहिल्या मसुद्यानंतर 50%, सुपूर्द केल्यावर 50%"},
  "All read": {"hi": "सभी पढ़ लिए", "mr": "सर्व वाचले"},
  "Work offer": {hi:"काम का प्रस्ताव",mr:"कामाची ऑफर"},
  "WORK OFFER / RECORDED IN VEYRO": {hi:"काम का प्रस्ताव / Veyro में दर्ज",mr:"कामाची ऑफर / Veyro मध्ये नोंदवली"},
  "Client/company": {hi:"ग्राहक/कंपनी",mr:"क्लायंट/कंपनी"},
  "Payment": {hi:"भुगतान",mr:"देयक"},
  "Working days": {hi:"कार्य दिवस",mr:"कामाचे दिवस"},
  "Working hours": {hi:"काम के घंटे",mr:"कामाचे तास"},
  "Project deadline": {hi:"प्रोजेक्ट की अंतिम तारीख",mr:"प्रकल्पाची अंतिम मुदत"},
  "Payment terms": {hi:"भुगतान की शर्तें",mr:"देयकाच्या अटी"},
  "Payment schedule": {hi:"भुगतान समय-सारणी",mr:"देयकाचे वेळापत्रक"},
  "WORK DESCRIPTION / DELIVERABLES": {hi:"काम का विवरण / डिलिवरेबल्स",mr:"कामाचे वर्णन / अपेक्षित काम"},
  "CLIENT SIGNATURE IMAGE": {hi:"ग्राहक के हस्ताक्षर की तस्वीर",mr:"क्लायंटच्या स्वाक्षरीचे चित्र"},
  "Status": {hi:"स्थिति",mr:"स्थिती"},
  "Pending freelancer response": {hi:"फ्रीलांसर के उत्तर की प्रतीक्षा",mr:"फ्रीलान्सरच्या उत्तराची प्रतीक्षा"},
  "Accepted": {hi:"स्वीकृत",mr:"स्वीकारले"},
  "Declined": {hi:"अस्वीकृत",mr:"नाकारले"},
  "Cancelled": {hi:"रद्द किया गया",mr:"रद्द केले"},
  "Cancelled by client": {hi:"ग्राहक द्वारा रद्द",mr:"क्लायंटने रद्द केले"},
  "Responded": {hi:"जवाब दिया",mr:"उत्तर दिले"},
  "Accept offer": {hi:"प्रस्ताव स्वीकार करें",mr:"ऑफर स्वीकारा"},
  "Decline offer": {hi:"प्रस्ताव अस्वीकार करें",mr:"ऑफर नाकारा"},
  "Cancel pending offer": {hi:"लंबित प्रस्ताव रद्द करें",mr:"प्रलंबित ऑफर रद्द करा"},
  "You": {hi:"आप",mr:"तुम्ही"},
  "Other participant": {hi:"दूसरा प्रतिभागी",mr:"इतर सहभागी"},
  "Client digital signature image (max 30 KB) *": {"hi": "ग्राहक के हस्ताक्षर की तस्वीर (अधिकतम 30 KB) *", "mr": "क्लायंटच्या स्वाक्षरीचे चित्र (कमाल 30 KB) *"},
  "Send work offer ↗": {"hi": "प्रस्ताव भेजें ↗", "mr": "ऑफर पाठवा ↗"},
  "Message freelancer ↗": {"hi": "फ्रीलांसर को संदेश भेजें ↗", "mr": "फ्रीलान्सरला संदेश पाठवा ↗"},
  "No conversations yet. Clients can start a chat from Explore Freelancers.": {"hi": "अभी कोई बातचीत नहीं है। ग्राहक फ्रीलांसर खोज से शुरू कर सकते हैं।", "mr": "अजून संभाषणे नाहीत. क्लायंट्स फ्रीलान्सर शोधातून सुरुवात करू शकतात."},
  "This is a recorded offer, not a verified legal e-signature or payment mechanism. Review details before sending.": {"hi": "यह दर्ज किया गया प्रस्ताव है, सत्यापित कानूनी ई-हस्ताक्षर या भुगतान प्रणाली नहीं। भेजने से पहले जाँचें।", "mr": "ही नोंदवलेली ऑफर आहे, सत्यापित कायदेशीर ई-स्वाक्षरी किंवा पेमेंट प्रणाली नाही. पाठवण्यापूर्वी तपासा."},
  "Client signatures are stored privately with the offer, not published to the freelancer directory.": {"hi": "ग्राहक के हस्ताक्षर प्रस्ताव के साथ निजी तौर पर रखे जाते हैं, सार्वजनिक सूची में नहीं।", "mr": "क्लायंटच्या स्वाक्षऱ्या ऑफरसोबत खाजगी ठेवतात, सार्वजनिक यादीत नाही."},
  "Only the client can send an offer; the freelancer can accept or decline.": {"hi": "केवल ग्राहक प्रस्ताव भेज सकता है; फ्रीलांसर स्वीकार या अस्वीकार कर सकता है।", "mr": "फक्त क्लायंट ऑफर पाठवू शकतो; फ्रीलान्सर स्वीकारू किंवा नाकारू शकतो."},
  "Private text conversations and client work offers. No chat attachments.": {"hi": "निजी टेक्स्ट चैट और क्लाइंट के काम के प्रस्ताव। चैट में फ़ाइल भेजना उपलब्ध नहीं है।", "mr": "खाजगी मजकूर संदेश आणि क्लायंटच्या कामाच्या ऑफर. चॅटमध्ये फाइल पाठवता येत नाही."},
  "Home": {
    "hi": "होम",
    "mr": "मुख्यपृष्ठ"
  },
  "Categories": {
    "hi": "श्रेणियाँ",
    "mr": "श्रेणी"
  },
  "Why Veyro": {
    "hi": "Veyro क्यों",
    "mr": "Veyro का"
  },
  "About us": {
    "hi": "हमारे बारे में",
    "mr": "आमच्याबद्दल"
  },
  "Log in": {
    "hi": "लॉग इन",
    "mr": "लॉग इन"
  },
  "Sign up": {
    "hi": "साइन अप",
    "mr": "नोंदणी करा"
  },
  "Back to home": {
    "hi": "होम पर वापस",
    "mr": "मुख्यपृष्ठावर परत"
  },
  "Welcome back": {
    "hi": "वापसी पर स्वागत है",
    "mr": "पुन्हा स्वागत आहे"
  },
  "Make your mark": {
    "hi": "अपनी पहचान बनाएं",
    "mr": "तुमची ओळख निर्माण करा"
  },
  "Sign in with your email or Google. Your account type is detected automatically.": {
    "hi": "ईमेल या Google से लॉग इन करें। आपका अकाउंट प्रकार अपने आप पहचाना जाएगा।",
    "mr": "ईमेल किंवा Google ने लॉग इन करा. तुमचा खाते प्रकार आपोआप ओळखला जाईल."
  },
  "Email address": {
    "hi": "ईमेल पता",
    "mr": "ईमेल पत्ता"
  },
  "Password": {
    "hi": "पासवर्ड",
    "mr": "पासवर्ड"
  },
  "Confirm password": {
    "hi": "पासवर्ड की पुष्टि करें",
    "mr": "पासवर्डची पुष्टी करा"
  },
  "Full name": {
    "hi": "पूरा नाम",
    "mr": "पूर्ण नाव"
  },
  "Remember me": {
    "hi": "मुझे याद रखें",
    "mr": "मला लक्षात ठेवा"
  },
  "Forgot password?": {
    "hi": "पासवर्ड भूल गए?",
    "mr": "पासवर्ड विसरलात?"
  },
  "Continue with Google": {
    "hi": "Google से जारी रखें",
    "mr": "Google ने पुढे जा"
  },
  "Create an account →": {
    "hi": "खाता बनाएँ →",
    "mr": "खाते तयार करा →"
  },
  "New to Veyro?": {
    "hi": "Veyro पर नए हैं?",
    "mr": "Veyro वर नवीन आहात?"
  },
  "Account type": {
    "hi": "खाते का प्रकार",
    "mr": "खात्याचा प्रकार"
  },
  "Freelancer": {
    "hi": "फ्रीलांसर",
    "mr": "फ्रीलान्सर"
  },
  "Client": {
    "hi": "क्लाइंट",
    "mr": "क्लायंट"
  },
  "Showcase your skills": {
    "hi": "अपना कौशल दिखाएँ",
    "mr": "तुमची कौशल्ये दाखवा"
  },
  "Discover great talent": {
    "hi": "बेहतरीन प्रतिभा खोजें",
    "mr": "उत्तम कौशल्य शोधा"
  },
  "Your details": {
    "hi": "आपकी जानकारी",
    "mr": "तुमची माहिती"
  },
  "Dashboard Home": {
    "hi": "डैशबोर्ड होम",
    "mr": "डॅशबोर्ड मुख्यपृष्ठ"
  },
  "My Profile": {
    "hi": "मेरी प्रोफ़ाइल",
    "mr": "माझे प्रोफाइल"
  },
  "My Portfolios": {
    "hi": "मेरे पोर्टफोलियो",
    "mr": "माझे पोर्टफोलिओ"
  },
  "Explore Freelancers": {
    "hi": "फ्रीलांसर खोजें",
    "mr": "फ्रीलान्सर शोधा"
  },
  "Saved Freelancers": {
    "hi": "सेव किए गए फ्रीलांसर",
    "mr": "जतन केलेले फ्रीलान्सर"
  },
  "Messages": {
    "hi": "संदेश",
    "mr": "संदेश"
  },
  "Settings": {
    "hi": "सेटिंग्स",
    "mr": "सेटिंग्ज"
  },
  "Sign out": {
    "hi": "साइन आउट",
    "mr": "साइन आउट"
  },
  "Welcome back,": {
    "hi": "वापसी पर स्वागत है,",
    "mr": "पुन्हा स्वागत आहे,"
  },
  "My profile": {
    "hi": "मेरी प्रोफ़ाइल",
    "mr": "माझे प्रोफाइल"
  },
  "My portfolios": {
    "hi": "मेरे पोर्टफोलियो",
    "mr": "माझे पोर्टफोलिओ"
  },
  "Explore freelancers": {
    "hi": "फ्रीलांसर खोजें",
    "mr": "फ्रीलान्सर शोधा"
  },
  "Saved freelancers": {
    "hi": "सेव किए गए फ्रीलांसर",
    "mr": "जतन केलेले फ्रीलान्सर"
  },
  "Save profile": {
    "hi": "प्रोफ़ाइल सेव करें",
    "mr": "प्रोफाइल जतन करा"
  },
  "Display name *": {
    "hi": "प्रदर्शित नाम *",
    "mr": "दर्शवले जाणारे नाव *"
  },
  "Headline": {
    "hi": "शीर्षक",
    "mr": "मथळा"
  },
  "Location": {
    "hi": "स्थान",
    "mr": "ठिकाण"
  },
  "About me": {
    "hi": "मेरे बारे में",
    "mr": "माझ्याबद्दल"
  },
  "Skills": {
    "hi": "कौशल",
    "mr": "कौशल्ये"
  },
  "Category": {
    "hi": "श्रेणी",
    "mr": "श्रेणी"
  },
  "Experience level": {
    "hi": "अनुभव स्तर",
    "mr": "अनुभव पातळी"
  },
  "Availability": {
    "hi": "उपलब्धता",
    "mr": "उपलब्धता"
  },
  "Beginner": {
    "hi": "शुरुआती",
    "mr": "नवशिक्या"
  },
  "Intermediate": {
    "hi": "मध्यम",
    "mr": "मध्यम"
  },
  "Expert": {
    "hi": "विशेषज्ञ",
    "mr": "तज्ज्ञ"
  },
  "Available for work": {
    "hi": "काम के लिए उपलब्ध",
    "mr": "कामासाठी उपलब्ध"
  },
  "Currently busy": {
    "hi": "अभी व्यस्त",
    "mr": "सध्या व्यस्त"
  },
  "Not specified": {
    "hi": "निर्दिष्ट नहीं",
    "mr": "नमूद नाही"
  },
  "All experience levels": {
    "hi": "सभी अनुभव स्तर",
    "mr": "सर्व अनुभव पातळ्या"
  },
  "Any availability": {
    "hi": "कोई भी उपलब्धता",
    "mr": "कोणतीही उपलब्धता"
  },
  "All categories": {
    "hi": "सभी श्रेणियाँ",
    "mr": "सर्व श्रेणी"
  },
  "Clear filters": {
    "hi": "फ़िल्टर हटाएँ",
    "mr": "फिल्टर काढा"
  },
  "Refresh": {
    "hi": "रीफ़्रेश",
    "mr": "रिफ्रेश"
  },
  "Save visibility": {
    "hi": "दृश्यता सेव करें",
    "mr": "दृश्यमानता जतन करा"
  },
  "Make my freelancer profile discoverable": {
    "hi": "मेरी फ्रीलांसर प्रोफ़ाइल खोजने योग्य बनाएँ",
    "mr": "माझे फ्रीलान्सर प्रोफाइल शोधण्यायोग्य करा"
  },
  "Upload photo": {
    "hi": "फ़ोटो अपलोड करें",
    "mr": "फोटो अपलोड करा"
  },
  "Remove photo": {
    "hi": "फ़ोटो हटाएँ",
    "mr": "फोटो काढा"
  },
  "Choose a photo": {
    "hi": "फ़ोटो चुनें",
    "mr": "फोटो निवडा"
  },
  "Add your photo": {
    "hi": "अपनी फ़ोटो जोड़ें",
    "mr": "तुमचा फोटो जोडा"
  },
  "Your profile photo": {
    "hi": "आपकी प्रोफ़ाइल फ़ोटो",
    "mr": "तुमचा प्रोफाइल फोटो"
  },
  "Your photo will appear in the header and profile.": {
    "hi": "आपकी फ़ोटो हेडर और प्रोफ़ाइल में दिखाई देगी।",
    "mr": "तुमचा फोटो हेडर आणि प्रोफाइलमध्ये दिसेल."
  },
  "Add a project": {
    "hi": "प्रोजेक्ट जोड़ें",
    "mr": "प्रकल्प जोडा"
  },
  "Edit project": {
    "hi": "प्रोजेक्ट संपादित करें",
    "mr": "प्रकल्प संपादित करा"
  },
  "Project title": {
    "hi": "प्रोजेक्ट का शीर्षक",
    "mr": "प्रकल्पाचे शीर्षक"
  },
  "Description": {
    "hi": "विवरण",
    "mr": "वर्णन"
  },
  "Project link": {
    "hi": "प्रोजेक्ट लिंक",
    "mr": "प्रकल्प लिंक"
  },
  "Account details": {
    "hi": "खाते का विवरण",
    "mr": "खात्याची माहिती"
  },
  "Signed-in account": {
    "hi": "लॉग इन किया गया खाता",
    "mr": "लॉग इन केलेले खाते"
  },
  "Account type can't be switched from Settings. For password changes, use the reset-password flow.": {
    "hi": "सेटिंग्स से खाता प्रकार नहीं बदला जा सकता। पासवर्ड बदलने के लिए रीसेट विकल्प उपयोग करें।",
    "mr": "सेटिंग्जमधून खाते प्रकार बदलता येत नाही. पासवर्ड बदलण्यासाठी रीसेट पर्याय वापरा."
  },
  "Reset my password ↗": {
    "hi": "पासवर्ड रीसेट करें ↗",
    "mr": "पासवर्ड रीसेट करा ↗"
  },
  "Your profile is private": {
    "hi": "आपकी प्रोफ़ाइल निजी है",
    "mr": "तुमचे प्रोफाइल खासगी आहे"
  },
  "Your account type and registered email are not public directory fields.": {
    "hi": "आपका खाता प्रकार और ईमेल सार्वजनिक नहीं हैं।",
    "mr": "तुमचा खाते प्रकार आणि ईमेल सार्वजनिक नाहीत."
  },
  "Profile completion": {
    "hi": "प्रोफ़ाइल पूर्णता",
    "mr": "प्रोफाइल पूर्णता"
  },
  "Complete your profile": {
    "hi": "अपनी प्रोफ़ाइल पूरी करें",
    "mr": "तुमचे प्रोफाइल पूर्ण करा"
  },
  "Complete your profile to make a great first impression.": {
    "hi": "अच्छी पहली छाप के लिए अपनी प्रोफ़ाइल पूरी करें।",
    "mr": "चांगला पहिला ठसा उमटवण्यासाठी प्रोफाइल पूर्ण करा."
  },
  "Profile preview": {
    "hi": "प्रोफ़ाइल पूर्वावलोकन",
    "mr": "प्रोफाइल पूर्वावलोकन"
  },
  "Show up in Explore Freelancers": {
    "hi": "फ्रीलांसर खोज में दिखें",
    "mr": "फ्रीलान्सर शोधात दिसा"
  },
  "Delete my account": {
    "hi": "मेरा खाता मिटाएँ",
    "mr": "माझे खाते हटवा"
  },
  "Type DELETE to confirm": {
    "hi": "पुष्टि के लिए DELETE लिखें",
    "mr": "पुष्टीसाठी DELETE टाइप करा"
  },
  "Permanently delete account": {
    "hi": "खाता हमेशा के लिए मिटाएँ",
    "mr": "खाते कायमचे हटवा"
  },
  "Current password (email/password accounts)": {
    "hi": "वर्तमान पासवर्ड (ईमेल खाते)",
    "mr": "सध्याचा पासवर्ड (ईमेल खाते)"
  },
  "You may be asked to sign in again to confirm your identity.": {
    "hi": "पहचान की पुष्टि के लिए दोबारा लॉग इन करना पड़ सकता है।",
    "mr": "ओळख पटवण्यासाठी पुन्हा लॉग इन करावे लागू शकते."
  },
  "No saved freelancers": {
    "hi": "कोई सेव फ्रीलांसर नहीं",
    "mr": "जतन केलेले फ्रीलान्सर नाहीत"
  },
  "Sign out of Veyro": {
    "hi": "Veyro से साइन आउट करें",
    "mr": "Veyro मधून साइन आउट करा"
  },
  "Get started": {
    "hi": "शुरू करें",
    "mr": "सुरुवात करा"
  },
  "Browse skills": {
    "hi": "कौशल देखें",
    "mr": "कौशल्ये पहा"
  },
  "How it works": {
    "hi": "यह कैसे काम करता है",
    "mr": "हे कसे काम करते"
  },
  "Find your category": {
    "hi": "अपनी श्रेणी खोजें",
    "mr": "तुमची श्रेणी शोधा"
  },
  "Web Development": {
    "hi": "वेब डेवलपमेंट",
    "mr": "वेब डेव्हलपमेंट"
  },
  "Graphic Design": {
    "hi": "ग्राफ़िक डिज़ाइन",
    "mr": "ग्राफिक डिझाइन"
  },
  "Mobile App Development": {
    "hi": "मोबाइल ऐप डेवलपमेंट",
    "mr": "मोबाइल ॲप डेव्हलपमेंट"
  },
  "Digital Marketing": {
    "hi": "डिजिटल मार्केटिंग",
    "mr": "डिजिटल मार्केटिंग"
  },
  "Video Editing": {
    "hi": "वीडियो एडिटिंग",
    "mr": "व्हिडिओ संपादन"
  },
  "Writing & Translation": {
    "hi": "लेखन और अनुवाद",
    "mr": "लेखन आणि भाषांतर"
  },
  "Data Science & Analytics": {
    "hi": "डेटा विज्ञान और विश्लेषण",
    "mr": "डेटा विज्ञान आणि विश्लेषण"
  },
  "AI & Machine Learning": {
    "hi": "एआई और मशीन लर्निंग",
    "mr": "एआय आणि मशीन लर्निंग"
  },
  "UI/UX Design": {
    "hi": "यूआई/यूएक्स डिज़ाइन",
    "mr": "यूआय/यूएक्स डिझाइन"
  },
  "Photography": {
    "hi": "फ़ोटोग्राफ़ी",
    "mr": "छायाचित्रण"
  },
  "Cybersecurity": {
    "hi": "साइबर सुरक्षा",
    "mr": "सायबर सुरक्षा"
  },
  "3D Design & Animation": {
    "hi": "3डी डिज़ाइन और एनिमेशन",
    "mr": "3D डिझाइन आणि ॲनिमेशन"
  },
  "Virtual Assistance": {
    "hi": "वर्चुअल सहायता",
    "mr": "आभासी सहाय्य"
  },
  "Business & Consulting": {
    "hi": "व्यापार और परामर्श",
    "mr": "व्यवसाय आणि सल्लागार"
  },
  "Education & Tutoring": {
    "hi": "शिक्षा और ट्यूशन",
    "mr": "शिक्षण आणि मार्गदर्शन"
  },
  "Create": {
    "hi": "बनाएँ",
    "mr": "तयार करा"
  },
  "Code": {
    "hi": "कोड",
    "mr": "कोड"
  },
  "Imagine": {
    "hi": "कल्पना करें",
    "mr": "कल्पना करा"
  },
  "Search freelancers": {
    "hi": "फ्रीलांसर खोजें",
    "mr": "फ्रीलान्सर शोधा"
  },
  "View full profile ↗": {
    "hi": "पूरी प्रोफ़ाइल देखें ↗",
    "mr": "संपूर्ण प्रोफाइल पहा ↗"
  },
  "No matches found": {
    "hi": "कोई परिणाम नहीं मिला",
    "mr": "कोणतेही परिणाम नाहीत"
  },
  "No published freelancers yet": {
    "hi": "अभी कोई सार्वजनिक फ्रीलांसर नहीं",
    "mr": "अद्याप सार्वजनिक फ्रीलान्सर नाहीत"
  },
  "☆ Save": {
    "hi": "☆ सेव करें",
    "mr": "☆ जतन करा"
  },
  "★ Saved": {
    "hi": "★ सेव किया",
    "mr": "★ जतन केले"
  },
  "★ Remove from saved": {
    "hi": "★ सेव सूची से हटाएँ",
    "mr": "★ जतन केलेल्यातून काढा"
  },
  "Language": {
    "hi": "भाषा",
    "mr": "भाषा"
  },
  "Toggle dark mode": {
    "hi": "डार्क मोड बदलें",
    "mr": "डार्क मोड बदला"
  },
  "Toggle light mode": {
    "hi": "लाइट मोड बदलें",
    "mr": "लाइट मोड बदला"
  },
  "Light mode": {
    "hi": "लाइट मोड",
    "mr": "लाइट मोड"
  },
  "Dark mode": {
    "hi": "डार्क मोड",
    "mr": "डार्क मोड"
  },
  "Dashboard": {
    "hi": "डैशबोर्ड",
    "mr": "डॅशबोर्ड"
  },
  "Privacy": {
    "hi": "गोपनीयता",
    "mr": "गोपनीयता"
  },
  "Terms": {
    "hi": "नियम",
    "mr": "अटी"
  },
  "Back to Explore": {
    "hi": "खोज पर वापस",
    "mr": "शोधावर परत"
  },
  "Visit project ↗": {
    "hi": "प्रोजेक्ट खोलें ↗",
    "mr": "प्रकल्प उघडा ↗"
  },
  "About Veyro": {
    "hi": "Veyro के बारे में",
    "mr": "Veyro बद्दल"
  },
  "Filter by skill (e.g. React)": {
    "hi": "कौशल फ़िल्टर करें (जैसे React)",
    "mr": "कौशल्याने फिल्टर करा (उदा. React)"
  },
  "Search by name, skill, or headline": {
    "hi": "नाम, कौशल या शीर्षक से खोजें",
    "mr": "नाव, कौशल्य किंवा मथळा शोधा"
  },
  "Enter your password": {
    "hi": "पासवर्ड दर्ज करें",
    "mr": "पासवर्ड प्रविष्ट करा"
  },
  "Your full name": {
    "hi": "आपका पूरा नाम",
    "mr": "तुमचे पूर्ण नाव"
  },
  "At least 8 characters": {
    "hi": "कम से कम 8 अक्षर",
    "mr": "किमान ८ अक्षरे"
  },
  "Re-enter your password": {
    "hi": "पासवर्ड दोबारा दर्ज करें",
    "mr": "पासवर्ड पुन्हा टाका"
  },
  "Show": {
    "hi": "दिखाएँ",
    "mr": "दाखवा"
  },
  "Hide": {
    "hi": "छिपाएँ",
    "mr": "लपवा"
  },
  "Log In": {
    "hi": "लॉग इन",
    "mr": "लॉग इन"
  },
  "Sign Up": {
    "hi": "साइन अप",
    "mr": "नोंदणी करा"
  },
  "Not now": {
    "hi": "अभी नहीं",
    "mr": "आता नको"
  },
  "Skip to content": {
    "hi": "सीधे सामग्री पर जाएँ",
    "mr": "थेट मजकुराकडे जा"
  },
  "About Us": {
    "hi": "हमारे बारे में",
    "mr": "आमच्याबद्दल"
  },
  "Explore": {
    "hi": "खोजें",
    "mr": "शोधा"
  },
  "For makers": {
    "hi": "निर्माताओं के लिए",
    "mr": "निर्मात्यांसाठी"
  },
  "Get to know us": {
    "hi": "हमें जानें",
    "mr": "आमच्याबद्दल जाणून घ्या"
  },
  "See the vision": {
    "hi": "हमारी सोच जानें",
    "mr": "आमची दृष्टी पहा"
  },
  "Filter categories": {
    "hi": "श्रेणियाँ फ़िल्टर करें",
    "mr": "श्रेणी फिल्टर करा"
  },
  "Show all categories": {
    "hi": "सभी श्रेणियाँ दिखाएँ",
    "mr": "सर्व श्रेणी दाखवा"
  },
  "No categories found": {
    "hi": "कोई श्रेणी नहीं मिली",
    "mr": "कोणतीही श्रेणी सापडली नाही"
  },
  "Find the right words for every story.": {
    "hi": "हर कहानी के लिए सही शब्द खोजें।",
    "mr": "प्रत्येक कथेसाठी योग्य शब्द शोधा."
  },
  "Build the web, one idea at a time.": {
    "hi": "एक-एक विचार से वेब बनाएँ।",
    "mr": "प्रत्येक कल्पनेतून वेब तयार करा."
  },
  "Make beautiful things that speak.": {
    "hi": "ऐसा सुंदर डिज़ाइन बनाएँ जो खुद बोले।",
    "mr": "बोलके आणि सुंदर डिझाइन तयार करा."
  },
  "Bring great experiences to every screen.": {
    "hi": "हर स्क्रीन पर बेहतरीन अनुभव लाएँ।",
    "mr": "प्रत्येक स्क्रीनवर उत्तम अनुभव आणा."
  },
  "Get good ideas in front of people.": {
    "hi": "अच्छे विचार लोगों तक पहुँचाएँ।",
    "mr": "चांगल्या कल्पना लोकांपर्यंत पोहोचवा."
  },
  "Turn moments into stories worth sharing.": {
    "hi": "पलों को यादगार कहानियों में बदलें।",
    "mr": "क्षणांचे सुंदर कथांमध्ये रूपांतर करा."
  },
  "Turn information into insight.": {
    "hi": "जानकारी को समझ में बदलें।",
    "mr": "माहितीतून अंतर्दृष्टी मिळवा."
  },
  "Explore what's possible with intelligence.": {
    "hi": "बुद्धिमत्ता के नए अवसर खोजें।",
    "mr": "बुद्धिमत्तेच्या नव्या शक्यता शोधा."
  },
  "Make every interaction feel effortless.": {
    "hi": "हर इंटरैक्शन आसान बनाएँ।",
    "mr": "प्रत्येक संवाद सहज करा."
  },
  "See the ordinary in extraordinary ways.": {
    "hi": "साधारण चीजों को असाधारण नज़र से देखें।",
    "mr": "सामान्य गोष्टी वेगळ्या नजरेने पहा."
  },
  "Help build a safer digital world.": {
    "hi": "सुरक्षित डिजिटल दुनिया बनाने में मदद करें।",
    "mr": "सुरक्षित डिजिटल जग घडवण्यास मदत करा."
  },
  "Give bold imagination a new dimension.": {
    "hi": "कल्पना को नया आयाम दें।",
    "mr": "कल्पनांना नवे परिमाण द्या."
  },
  "Keep the moving parts moving.": {
    "hi": "कामकाज सुचारु रखें।",
    "mr": "काम सुरळीत चालू ठेवा."
  },
  "Find clarity and shape what comes next.": {
    "hi": "स्पष्टता पाएँ और अगला कदम तय करें।",
    "mr": "स्पष्टता मिळवा आणि पुढचा मार्ग ठरवा."
  },
  "Share knowledge that makes a difference.": {
    "hi": "ऐसा ज्ञान बाँटें जो बदलाव लाए।",
    "mr": "बदल घडवणारे ज्ञान वाटा."
  },
  "Create account": {
    "hi": "खाता बनाएँ",
    "mr": "खाते तयार करा"
  },
  "Sign up with Google": {
    "hi": "Google से साइन अप करें",
    "mr": "Google ने नोंदणी करा"
  },
  "Log in →": {
    "hi": "लॉग इन →",
    "mr": "लॉग इन →"
  },
  "Already have an account?": {
    "hi": "पहले से खाता है?",
    "mr": "आधीपासून खाते आहे?"
  },
  "Choose how you want to use Veyro. This choice is saved to your account.": {
    "hi": "Veyro का उपयोग कैसे करेंगे, चुनें। यह विकल्प आपके खाते में सेव होगा।",
    "mr": "Veyro कसा वापरायचा ते निवडा. ही निवड तुमच्या खात्यात जतन होईल."
  },
  "Create a profile for the side of Veyro that fits you.": {
    "hi": "अपने लिए सही Veyro प्रोफ़ाइल बनाएँ।",
    "mr": "तुमच्यासाठी योग्य Veyro प्रोफाइल तयार करा."
  },
  "Use at least 8 characters. Your password stays in Firebase Authentication, not the Veyro database.": {
    "hi": "कम से कम 8 अक्षर रखें। पासवर्ड Firebase Authentication में सुरक्षित रहता है।",
    "mr": "किमान ८ अक्षरे वापरा. पासवर्ड Firebase Authentication मध्ये सुरक्षित राहतो."
  },
  "Remember me keeps you signed in after closing the browser. Without it, the session ends when the tab or window closes.": {
    "hi": "मुझे याद रखें चुनने पर ब्राउज़र बंद करने के बाद भी लॉग इन रहेंगे।",
    "mr": "मला लक्षात ठेवा निवडल्यास ब्राउझर बंद केल्यानंतरही लॉग इन राहाल."
  },
  "I agree to the": {
    "hi": "मैं सहमत हूँ",
    "mr": "मी सहमत आहे"
  },
  "Terms & Conditions": {
    "hi": "नियम और शर्तें",
    "mr": "अटी व शर्ती"
  },
  "Privacy Notice": {
    "hi": "गोपनीयता सूचना",
    "mr": "गोपनीयता सूचना"
  },
  "YOUR WORK STARTS HERE": {
    "hi": "आपका काम यहाँ से शुरू होता है",
    "mr": "तुमचे काम येथे सुरू होते"
  },
  "THE NEXT CHAPTER": {
    "hi": "अगला अध्याय",
    "mr": "पुढचा अध्याय"
  },
  "One place to showcase, discover, and connect.": {
    "hi": "दिखाने, खोजने और जुड़ने की एक जगह।",
    "mr": "दाखवण्यासाठी, शोधण्यासाठी आणि जोडण्यासाठी एक ठिकाण."
  },
  "GOOD WORK IS BETTER TOGETHER.": {
    "hi": "मिलकर बेहतर काम होता है।",
    "mr": "एकत्रित काम अधिक चांगले होते."
  },
  "Your headline goes here.": {
    "hi": "आपका शीर्षक यहाँ आएगा।",
    "mr": "तुमचा मथळा येथे दिसेल."
  },
  "PROFILE PREVIEW": {
    "hi": "प्रोफ़ाइल पूर्वावलोकन",
    "mr": "प्रोफाइल पूर्वावलोकन"
  },
  "YOUR PROFILE PHOTO": {
    "hi": "आपकी प्रोफ़ाइल फ़ोटो",
    "mr": "तुमचा प्रोफाइल फोटो"
  },
  "PROFILE COMPLETION": {
    "hi": "प्रोफ़ाइल पूर्णता",
    "mr": "प्रोफाइल पूर्णता"
  },
  "ACCOUNT DETAILS": {
    "hi": "खाते का विवरण",
    "mr": "खात्याचा तपशील"
  },
  "DANGER ZONE": {
    "hi": "सावधानी क्षेत्र",
    "mr": "धोक्याचा विभाग"
  },
  "ACCOUNT / SETTINGS": {
    "hi": "खाता / सेटिंग्स",
    "mr": "खाते / सेटिंग्ज"
  },
  "ACCOUNT / PROFILE": {
    "hi": "खाता / प्रोफ़ाइल",
    "mr": "खाते / प्रोफाइल"
  },
  "DISCOVER / PEOPLE": {
    "hi": "लोगों की खोज",
    "mr": "लोक शोधा"
  },
  "DISCOVER / SAVED": {
    "hi": "सेव किए गए लोग",
    "mr": "जतन केलेले लोक"
  },
  "CONNECT / MESSAGES": {
    "hi": "संपर्क / संदेश",
    "mr": "संपर्क / संदेश"
  },
  "COMING IN A LATER PHASE": {
    "hi": "अगले चरण में आ रहा है",
    "mr": "पुढील टप्प्यात येत आहे"
  },
  "YOUR NEXT MOVE": {
    "hi": "आपका अगला कदम",
    "mr": "तुमची पुढची पायरी"
  },
  "SESSION": {
    "hi": "सत्र",
    "mr": "सत्र"
  },
  "PRIVACY": {
    "hi": "गोपनीयता",
    "mr": "गोपनीयता"
  },
  "Email": {
    "hi": "ईमेल",
    "mr": "ईमेल"
  },
  "Add project": {
    "hi": "प्रोजेक्ट जोड़ें",
    "mr": "प्रकल्प जोडा"
  },
  "Add portfolio projects": {
    "hi": "पोर्टफोलियो प्रोजेक्ट जोड़ें",
    "mr": "पोर्टफोलिओ प्रकल्प जोडा"
  },
  "Cancel editing": {
    "hi": "संपादन रद्द करें",
    "mr": "संपादन रद्द करा"
  },
  "Project title *": {
    "hi": "प्रोजेक्ट शीर्षक *",
    "mr": "प्रकल्प शीर्षक *"
  },
  "Description *": {
    "hi": "विवरण *",
    "mr": "वर्णन *"
  },
  "Category *": {
    "hi": "श्रेणी *",
    "mr": "श्रेणी *"
  },
  "Choose a category": {
    "hi": "श्रेणी चुनें",
    "mr": "श्रेणी निवडा"
  },
  "YOUR ROLE": {
    "hi": "आपकी भूमिका",
    "mr": "तुमची भूमिका"
  },
  "YOUR WORKSPACE / QUICK ACCESS": {
    "hi": "आपका कार्यक्षेत्र / त्वरित पहुँच",
    "mr": "तुमचे कार्यक्षेत्र / झटपट प्रवेश"
  },
  "Start here": {
    "hi": "यहाँ से शुरू करें",
    "mr": "येथून सुरुवात करा"
  },
  "Loading freelancers…": {
    "hi": "फ्रीलांसर लोड हो रहे हैं…",
    "mr": "फ्रीलान्सर लोड होत आहेत…"
  },
  "Loading saved freelancers…": {
    "hi": "सेव किए गए फ्रीलांसर लोड हो रहे हैं…",
    "mr": "जतन केलेले फ्रीलान्सर लोड होत आहेत…"
  },
  "Checking your Veyro session…": {
    "hi": "Veyro सत्र जाँचा जा रहा है…",
    "mr": "Veyro सत्र तपासत आहोत…"
  },
  "Your inbox will appear here.": {
    "hi": "आपका इनबॉक्स यहाँ आएगा।",
    "mr": "तुमचा इनबॉक्स येथे दिसेल."
  },
  "Your projects": {
    "hi": "आपके प्रोजेक्ट",
    "mr": "तुमचे प्रकल्प"
  },
  "Saved portfolio items": {
    "hi": "सेव किए पोर्टफोलियो",
    "mr": "जतन केलेले पोर्टफोलिओ"
  },
  "Explore freelancers ↗": {
    "hi": "फ्रीलांसर खोजें ↗",
    "mr": "फ्रीलान्सर शोधा ↗"
  },
  "Good work starts with a great place to share it.": {
    "hi": "अच्छे काम के लिए उसे साझा करने की अच्छी जगह चाहिए।",
    "mr": "चांगले काम शेअर करण्यासाठी चांगली जागा हवी."
  },
  "Make your space feel like you.": {
    "hi": "अपनी जगह को अपनी पहचान दें।",
    "mr": "तुमच्या जागेला तुमची ओळख द्या."
  },
  "Discover people across different skills.": {
    "hi": "अलग-अलग कौशल वाले लोगों को खोजें।",
    "mr": "वेगवेगळ्या कौशल्यांचे लोक शोधा."
  },
  "Tell clients what you do and what makes your work different.": {
    "hi": "क्लाइंट को बताएँ आप क्या करते हैं और आपका काम खास क्यों है।",
    "mr": "क्लायंटना तुमच्या कामाचे वैशिष्ट्य सांगा."
  },
  "Keep your personal details and project interests up to date.": {
    "hi": "अपनी जानकारी और प्रोजेक्ट रुचियाँ अपडेट रखें।",
    "mr": "तुमची माहिती आणि प्रकल्प आवडी अद्ययावत ठेवा."
  },
  "People you've bookmarked for future projects. Your saved list is private.": {
    "hi": "भविष्य के प्रोजेक्ट के लिए सेव किए लोग। यह सूची निजी है।",
    "mr": "पुढील प्रकल्पांसाठी जतन केलेले लोक. ही यादी खासगी आहे."
  },
  "Find real freelancer accounts whose owners have chosen to publish their profiles.": {
    "hi": "ऐसे फ्रीलांसर खोजें जिन्होंने अपनी प्रोफ़ाइल सार्वजनिक की है।",
    "mr": "ज्यांनी प्रोफाइल प्रकाशित केली आहेत असे फ्रीलान्सर शोधा."
  },
  "Control your account and the information you choose to share.": {
    "hi": "अपने खाते और साझा जानकारी पर नियंत्रण रखें।",
    "mr": "तुमचे खाते आणि शेअर केलेली माहिती नियंत्रित करा."
  },
  "Conversations will live here once real-time messaging is added.": {
    "hi": "रियल-टाइम मैसेजिंग आने पर बातचीत यहाँ दिखेगी।",
    "mr": "रिअल-टाइम मेसेजिंग आल्यावर संभाषणे येथे दिसतील."
  },
  "JPG, PNG or WebP · Original and uploaded image must be 10–200 KB · Center-cropped square": {
    "hi": "JPG, PNG या WebP · मूल और अपलोड फ़ोटो 10–200 KB · बीच से वर्गाकार क्रॉप",
    "mr": "JPG, PNG किंवा WebP · मूळ व अपलोड फोटो 10–200 KB · मध्यभागी चौरस क्रॉप"
  },
  "Freelancers will appear here once they publish their profiles from Dashboard Home.": {
    "hi": "फ्रीलांसर डैशबोर्ड होम से अपनी प्रोफ़ाइल प्रकाशित करेंगे तो यहाँ दिखेंगे।",
    "mr": "फ्रीलान्सर डॅशबोर्ड मुख्यपृष्ठावरून प्रोफाइल प्रकाशित करतील तेव्हा येथे दिसतील."
  },
  "Your details are private unless you publish your freelancer listing from Dashboard Home.": {
    "hi": "डैशबोर्ड होम से प्रोफ़ाइल प्रकाशित करने तक आपकी जानकारी निजी रहती है।",
    "mr": "डॅशबोर्ड मुख्यपृष्ठावरून प्रोफाइल प्रकाशित करेपर्यंत तुमची माहिती खासगी राहते."
  },
  "Client profiles are not listed in Explore Freelancers. Your account type and registered email are not public directory fields.": {
    "hi": "क्लाइंट प्रोफ़ाइल खोज सूची में नहीं आतीं। खाता प्रकार और ईमेल सार्वजनिक नहीं होते।",
    "mr": "क्लायंट प्रोफाइल शोधात दिसत नाहीत. खाते प्रकार आणि ईमेल सार्वजनिक नसतात."
  },
  "You'll return to the landing page and can sign in again whenever you need.": {
    "hi": "आप होम पेज पर लौटेंगे और फिर कभी भी लॉग इन कर सकते हैं।",
    "mr": "तुम्ही मुख्यपृष्ठावर जाल आणि पुन्हा लॉग इन करू शकता."
  },
  "This is a private client profile, visible only to you.": {
    "hi": "यह निजी क्लाइंट प्रोफ़ाइल केवल आपको दिखती है।",
    "mr": "हे खासगी क्लायंट प्रोफाइल फक्त तुम्हालाच दिसते."
  },
  "Keep a record of your projects. You can add, edit, and remove your work here.": {
    "hi": "अपने प्रोजेक्ट यहाँ जोड़ें, संपादित करें और हटाएँ।",
    "mr": "येथे प्रकल्प जोडा, संपादित करा आणि काढा."
  },
  "This is your space to shape your profile, build your portfolio, and explore creative people.": {
    "hi": "यहाँ प्रोफ़ाइल बनाएँ, पोर्टफोलियो तैयार करें और नए लोगों को खोजें।",
    "mr": "येथे प्रोफाइल तयार करा, पोर्टफोलिओ बनवा आणि नवे लोक शोधा."
  },
  "Find the right people to bring your next project to life. Your Veyro space starts here.": {
    "hi": "अगले प्रोजेक्ट के लिए सही लोगों को खोजें। आपका Veyro यहीं शुरू होता है।",
    "mr": "पुढील प्रकल्पासाठी योग्य लोक शोधा. तुमचे Veyro येथे सुरू होते."
  },
  "A space for people who turn ideas into real things.": {
    "hi": "विचारों को वास्तविकता में बदलने वालों की जगह।",
    "mr": "कल्पनांना वास्तवात आणणाऱ्यांसाठी एक जागा."
  }
};

// Additional complete homepage and key account-screen translations.
Object.assign(UI_TEXT, {
  "Why Veyro": {
    "hi": "Veyro क्यों",
    "mr": "Veyro का निवडावे?"
  },
  "INDEPENDENT WORK. INFINITE POSSIBILITY.": {
    "hi": "स्वतंत्र काम। अनंत संभावनाएँ।",
    "mr": "स्वतंत्र काम. अमर्याद शक्यता."
  },
  "MAKE": {
    "hi": "कुछ",
    "mr": "नवे"
  },
  "THINGS": {
    "hi": "करके",
    "mr": "काहीतरी"
  },
  "HAPPEN": {
    "hi": "दिखाएँ",
    "mr": "घडवा"
  },
  "Find freelancers by skill, explore their portfolios and discuss your project. Looking for work? Build a portfolio and share your best projects.": {"hi":"कौशल के अनुसार फ्रीलांसर खोजें, उनका काम देखें और अपने प्रोजेक्ट पर बात करें। काम खोज रहे हैं? अपना पोर्टफोलियो बनाकर बेहतरीन प्रोजेक्ट साझा करें।","mr":"कौशल्यानुसार फ्रीलान्सर शोधा, त्यांचे काम पाहा आणि तुमच्या प्रकल्पावर चर्चा करा. काम शोधत आहात? पोर्टफोलिओ तयार करून तुमचे उत्तम प्रकल्प दाखवा."},
  "Search freelance categories": {
    "hi": "फ्रीलांस श्रेणियाँ खोजें",
    "mr": "फ्रीलान्स श्रेणी शोधा"
  },
  "15 creative and technical categories.": {
    "hi": "15 रचनात्मक और तकनीकी श्रेणियाँ।",
    "mr": "15 सर्जनशील आणि तांत्रिक श्रेणी."
  },
  "One place to connect.": {
    "hi": "जुड़ने की एक जगह।",
    "mr": "जोडण्यासाठी एकच जागा."
  },
  "SYSTEM / CREATE": {
    "hi": "सिस्टम / निर्माण",
    "mr": "प्रणाली / निर्मिती"
  },
  "portfolio / preview": {
    "hi": "पोर्टफोलियो / झलक",
    "mr": "पोर्टफोलिओ / पूर्वावलोकन"
  },
  "Your next big idea": {
    "hi": "आपका अगला बड़ा विचार",
    "mr": "तुमची पुढची मोठी कल्पना"
  },
  "A place to make your work stand out": {
    "hi": "आपके काम को अलग पहचान देने की जगह",
    "mr": "तुमच्या कामाला वेगळी ओळख देणारी जागा"
  },
  "Portfolio": {
    "hi": "पोर्टफोलियो",
    "mr": "पोर्टफोलिओ"
  },
  "Design": {
    "hi": "डिज़ाइन",
    "mr": "डिझाइन"
  },
  "Development": {
    "hi": "डेवलपमेंट",
    "mr": "डेव्हलपमेंट"
  },
  "Ideas": {
    "hi": "विचार",
    "mr": "कल्पना"
  },
  "CONNECT": {
    "hi": "जुड़ें",
    "mr": "जोडा"
  },
  "INDEPENDENTLY": {
    "hi": "स्वतंत्र रूप से",
    "mr": "स्वतंत्रपणे"
  },
  "INDEPENDENT BY DESIGN": {
    "hi": "डिज़ाइन से स्वतंत्र",
    "mr": "मुळातच स्वतंत्र"
  },
  "DIRECTORY / 015": {
    "hi": "निर्देशिका / 015",
    "mr": "निर्देशिका / 015"
  },
  "FIND YOUR": {
    "hi": "अपना क्षेत्र",
    "mr": "आपले क्षेत्र"
  },
  "FIELD.": {
    "hi": "खोजें।",
    "mr": "शोधा."
  },
  "Every skill has a place. Explore fifteen disciplines built for makers, problem-solvers and curious minds.": {
    "hi": "हर कौशल की अपनी जगह है। रचनाकारों, समस्या सुलझाने वालों और जिज्ञासु लोगों के लिए 15 क्षेत्रों को खोजें।",
    "mr": "प्रत्येक कौशल्याला येथे स्थान आहे. निर्माते, समस्या सोडवणारे आणि जिज्ञासूंसाठी 15 क्षेत्रे शोधा."
  },
  "Filter categories": {
    "hi": "श्रेणियाँ फ़िल्टर करें",
    "mr": "श्रेणी फिल्टर करा"
  },
  "Search categories": {
    "hi": "श्रेणियाँ खोजें",
    "mr": "श्रेणी शोधा"
  },
  "Try “Graphic Design” or “AI”": {
    "hi": "“ग्राफ़िक डिज़ाइन” या “AI” खोजें",
    "mr": "“ग्राफिक डिझाइन” किंवा “AI” शोधा"
  },
  "No categories found": {
    "hi": "कोई श्रेणी नहीं मिली",
    "mr": "कोणतीही श्रेणी सापडली नाही"
  },
  "Try a broader search, or explore all 15 categories.": {
    "hi": "दूसरा शब्द खोजें या सभी 15 श्रेणियाँ देखें।",
    "mr": "वेगळा शब्द शोधा किंवा सर्व 15 श्रेणी पाहा."
  },
  "Show all categories": {
    "hi": "सभी श्रेणियाँ दिखाएँ",
    "mr": "सर्व श्रेणी दाखवा"
  },
  "Showing all 15 categories": {
    "hi": "सभी 15 श्रेणियाँ दिखाई जा रही हैं",
    "mr": "सर्व 15 श्रेणी दाखवत आहोत"
  },
  "Sign up or log in to see freelancers.": {
    "hi": "फ्रीलांसर देखने के लिए साइन अप या लॉग इन करें।",
    "mr": "फ्रीलान्सर पाहण्यासाठी नोंदणी करा किंवा लॉग इन करा."
  },
  "You can explore categories here, but you need a Veyro account to view freelancer profiles.": {
    "hi": "आप यहाँ श्रेणियाँ देख सकते हैं, लेकिन फ्रीलांसर प्रोफ़ाइल देखने के लिए Veyro खाता चाहिए।",
    "mr": "तुम्ही श्रेणी पाहू शकता; फ्रीलान्सर प्रोफाइल पाहण्यासाठी Veyro खाते आवश्यक आहे."
  },
  "Log In": {
    "hi": "लॉग इन",
    "mr": "लॉग इन"
  },
  "Sign Up": {
    "hi": "साइन अप",
    "mr": "नोंदणी करा"
  },
  "Not now": {
    "hi": "अभी नहीं",
    "mr": "आत्ता नको"
  },
  "THREE SIMPLE STEPS": {
    "hi": "तीन आसान चरण",
    "mr": "तीन सोप्या पायऱ्या"
  },
  "A SIMPLE WAY": {
    "hi": "जुड़ने का",
    "mr": "जोडण्याचा"
  },
  "TO CONNECT.": {
    "hi": "आसान तरीका।",
    "mr": "सोपा मार्ग."
  },
  "Simple by design. Built to help great work find its way into the world.": {
    "hi": "सरल डिज़ाइन, ताकि बेहतरीन काम सही लोगों तक पहुँचे।",
    "mr": "सोपे डिझाइन, उत्तम काम योग्य लोकांपर्यंत पोहोचण्यासाठी."
  },
  "Make your profile": {
    "hi": "अपनी प्रोफ़ाइल बनाएँ",
    "mr": "तुमचे प्रोफाइल तयार करा"
  },
  "Introduce yourself, your skills, and the things you love creating.": {
    "hi": "अपना परिचय, कौशल और पसंदीदा काम साझा करें।",
    "mr": "तुमची ओळख, कौशल्ये आणि आवडते काम सांगा."
  },
  "Showcase your work": {
    "hi": "अपना काम दिखाएँ",
    "mr": "तुमचे काम दाखवा"
  },
  "Put your projects and portfolio where people can discover them.": {
    "hi": "अपने प्रोजेक्ट और पोर्टफोलियो को लोगों के सामने लाएँ।",
    "mr": "तुमचे प्रकल्प आणि पोर्टफोलिओ लोकांसमोर मांडा."
  },
  "Start a conversation": {
    "hi": "बातचीत शुरू करें",
    "mr": "संवाद सुरू करा"
  },
  "Connect with people who need your skills and build something together.": {
    "hi": "अपने कौशल की ज़रूरत वाले लोगों से जुड़ें और साथ मिलकर कुछ बनाएँ।",
    "mr": "तुमच्या कौशल्यांची गरज असणाऱ्यांशी जोडा आणि एकत्र काहीतरी घडवा."
  },
  "These are Veyro's planned platform features. Portfolios and messaging will be added in upcoming phases; user accounts are available now.": {
    "hi": "ये Veyro की नियोजित सुविधाएँ हैं। कुछ सुविधाएँ आने वाले चरणों में जुड़ेंगी।",
    "mr": "ही Veyro ची नियोजित वैशिष्ट्ये आहेत. काही सुविधा पुढील टप्प्यांत जोडल्या जातील."
  },
  "WHY / VEYRO": {
    "hi": "क्यों / VEYRO",
    "mr": "का / VEYRO"
  },
  "MORE SIGNAL.": {
    "hi": "ज़्यादा सार।",
    "mr": "जास्त अर्थ."
  },
  "LESS NOISE.": {
    "hi": "कम शोर।",
    "mr": "कमी गोंधळ."
  },
  "Veyro is designed around what matters most: your skills, your projects, and meaningful connections.": {
    "hi": "Veyro में सबसे ज़रूरी हैं आपके कौशल, आपके प्रोजेक्ट और सार्थक संबंध।",
    "mr": "Veyro मध्ये तुमची कौशल्ये, प्रकल्प आणि अर्थपूर्ण नाती यांनाच महत्त्व आहे."
  },
  "Work first, always": {
    "hi": "काम सबसे पहले",
    "mr": "कामाला प्रथम प्राधान्य"
  },
  "Let your portfolio tell your story instead of getting lost in a crowded feed.": {
    "hi": "भीड़ में खोने के बजाय अपने पोर्टफोलियो को अपनी पहचान बनने दें।",
    "mr": "गर्दीत हरवण्याऐवजी तुमच्या पोर्टफोलिओतून तुमची ओळख होऊ द्या."
  },
  "Room for every skill": {
    "hi": "हर कौशल के लिए जगह",
    "mr": "प्रत्येक कौशल्याला स्थान"
  },
  "Creative, technical, analytical, or educational — there's a place for your expertise.": {
    "hi": "रचनात्मक, तकनीकी, विश्लेषणात्मक या शैक्षिक — हर विशेषज्ञता की यहाँ जगह है।",
    "mr": "सर्जनशील, तांत्रिक, विश्लेषणात्मक किंवा शैक्षणिक — प्रत्येक तज्ज्ञतेसाठी जागा आहे."
  },
  "Connections with purpose": {
    "hi": "मकसद से जुड़ें",
    "mr": "उद्देशपूर्ण जोडणी"
  },
  "A simpler path from discovering someone talented to starting a useful conversation.": {
    "hi": "प्रतिभा खोजने से लेकर उपयोगी बातचीत तक का आसान रास्ता।",
    "mr": "प्रतिभावान व्यक्ती शोधण्यापासून संवाद सुरू करण्यापर्यंतचा सोपा मार्ग."
  },
  "MADE FOR THE PEOPLE BEHIND THE IDEAS": {
    "hi": "विचारों को साकार करने वालों के लिए",
    "mr": "कल्पना साकार करणाऱ्यांसाठी"
  },
  "FOR PEOPLE": {
    "hi": "उनके लिए",
    "mr": "त्यांच्यासाठी"
  },
  "WHO": {
    "hi": "जो",
    "mr": "जे"
  },
  "MAKE.": {
    "hi": "बनाएँ।",
    "mr": "घडवतात."
  },
  "For late-night ideas, first drafts, bold experiments and the projects you're proud to call yours. Whatever you create, there's a space for it here.": {
    "hi": "देर रात के विचार, पहले ड्राफ्ट, नए प्रयोग और गर्व से दिखाए जाने वाले प्रोजेक्ट — आप जो भी बनाते हैं, यहाँ उसकी जगह है।",
    "mr": "रात्री सुचलेल्या कल्पना, पहिले मसुदे, धाडसी प्रयोग आणि अभिमानाचे प्रकल्प — तुमच्या प्रत्येक निर्मितीसाठी येथे जागा आहे."
  },
  "Code": {
    "hi": "कोड",
    "mr": "कोड"
  },
  "Create": {
    "hi": "बनाएँ",
    "mr": "निर्माण करा"
  },
  "Imagine": {
    "hi": "कल्पना करें",
    "mr": "कल्पना करा"
  },
  "THE STORY / 001": {
    "hi": "हमारी कहानी / 001",
    "mr": "आमची गोष्ट / 001"
  },
  "A DIFFERENT WAY": {
    "hi": "काम करने का",
    "mr": "काम करण्याची"
  },
  "TO WORK.": {
    "hi": "नया तरीका।",
    "mr": "नवी पद्धत."
  },
  "Veyro is a student-built freelance portfolio platform with a simple idea: make it easier for people with talent to meet people with ideas.": {
    "hi": "Veyro छात्रों द्वारा बनाया गया फ्रीलांस पोर्टफोलियो प्लेटफ़ॉर्म है, जो प्रतिभाशाली लोगों को नए विचारों वाले लोगों से जोड़ता है।",
    "mr": "Veyro हे विद्यार्थ्यांनी बनवलेले फ्रीलान्स पोर्टफोलिओ व्यासपीठ आहे, जे कौशल्य असणाऱ्यांना कल्पना असणाऱ्यांशी जोडते."
  },
  "We're creating a welcoming space where work speaks for itself, different disciplines meet, and collaborations can begin. The journey starts with a place to showcase your work.": {
    "hi": "हम एक ऐसी जगह बना रहे हैं जहाँ काम अपनी पहचान बताए, अलग-अलग क्षेत्रों के लोग मिलें और सहयोग शुरू हो। शुरुआत अपना काम दिखाने से होती है।",
    "mr": "आम्ही अशी जागा घडवत आहोत जिथे काम स्वतः बोलते, विविध क्षेत्रांतील लोक भेटतात आणि सहकार्य सुरू होते. सुरुवात आपले काम दाखवण्यापासून होते."
  },
  "YOUR WORK. YOUR PEOPLE. YOUR NEXT MOVE.": {
    "hi": "आपका काम। आपके लोग। आपका अगला कदम।",
    "mr": "तुमचे काम. तुमचे लोक. तुमचे पुढचे पाऊल."
  },
  "START MAKING": {
    "hi": "आज ही",
    "mr": "आजपासून"
  },
  "THINGS HAPPEN.": {
    "hi": "शुरू करें।",
    "mr": "सुरुवात करा."
  },
  "Big ideas are better when they're shared. Your space is coming together.": {
    "hi": "बड़े विचार साझा करने से और बेहतर बनते हैं। आपकी जगह तैयार हो रही है।",
    "mr": "मोठ्या कल्पना शेअर केल्यावर अधिक चांगल्या होतात. तुमची जागा आकार घेत आहे."
  },
  "How it works": {
    "hi": "यह कैसे काम करता है",
    "mr": "हे कसे काम करते"
  },
  "Browse skills": {
    "hi": "कौशल देखें",
    "mr": "कौशल्ये पाहा"
  },
  "Veyro. Made for makers.": {
    "hi": "Veyro. बनाने वालों के लिए।",
    "mr": "Veyro. निर्मात्यांसाठी."
  },
  "Made with intention": {
    "hi": "सोच-समझकर बनाया",
    "mr": "विचारपूर्वक घडवले"
  },
  "ACCOUNT RECOVERY": {
    "hi": "खाता पुनर्प्राप्ति",
    "mr": "खाते पुनर्प्राप्ती"
  },
  "Reset your password": {
    "hi": "पासवर्ड रीसेट करें",
    "mr": "पासवर्ड रीसेट करा"
  },
  "Enter the email address associated with your account.": {
    "hi": "अपने खाते से जुड़ा ईमेल पता दर्ज करें।",
    "mr": "तुमच्या खात्याशी जोडलेला ईमेल पत्ता द्या."
  },
  "We’ll email a password-reset link if the address is eligible for password sign-in. Google-only accounts should use Google sign-in.": {
    "hi": "यदि ईमेल पासवर्ड लॉगिन के लिए पात्र है, तो रीसेट लिंक भेजा जाएगा। केवल Google वाले खाते Google से लॉग इन करें।",
    "mr": "हा ईमेल पासवर्ड लॉगिनसाठी पात्र असल्यास रीसेट लिंक पाठवली जाईल. फक्त Google खाते असल्यास Google ने लॉग इन करा."
  },
  "Send reset link": {
    "hi": "रीसेट लिंक भेजें",
    "mr": "रीसेट लिंक पाठवा"
  },
  "Remembered your password?": {
    "hi": "पासवर्ड याद आ गया?",
    "mr": "पासवर्ड आठवला?"
  },
  "Back to log in →": {
    "hi": "लॉग इन पर वापस →",
    "mr": "लॉग इनकडे परत →"
  },
  "VEYRO / MADE FOR MAKERS": {
    "hi": "VEYRO / रचनाकारों के लिए",
    "mr": "VEYRO / निर्मात्यांसाठी"
  },
  "MY SPACE": {
    "hi": "मेरी जगह",
    "mr": "माझी जागा"
  },
  "IDEAS TO IMPACT.": {
    "hi": "विचार से बदलाव तक।",
    "mr": "कल्पनांतून प्रभाव."
  },
  "01  CREATE": {
    "hi": "01  बनाएँ",
    "mr": "01  निर्माण करा"
  },
  "◉  CONNECT": {
    "hi": "◉  जुड़ें",
    "mr": "◉  जोडा"
  },
  "BACK TO BUILDING WHAT MATTERS.": {
    "hi": "फिर से सार्थक काम की ओर।",
    "mr": "पुन्हा महत्त्वाच्या कामाकडे."
  },
  "MAKE YOUR NEXT MOVE COUNT.": {
    "hi": "अपने अगले कदम को यादगार बनाएँ।",
    "mr": "पुढचे पाऊल महत्त्वाचे ठरवा."
  },
  "and": {
    "hi": "और",
    "mr": "आणि"
  },
  "My dashboard": {
    "hi": "मेरा डैशबोर्ड",
    "mr": "माझा डॅशबोर्ड"
  },
  "VEYRO / WORKSPACE": {
    "hi": "VEYRO / कार्यक्षेत्र",
    "mr": "VEYRO / कार्यक्षेत्र"
  },
  "Your account": {
    "hi": "आपका खाता",
    "mr": "तुमचे खाते"
  },
  "Client account": {
    "hi": "क्लाइंट खाता",
    "mr": "क्लायंट खाते"
  },
  "Freelancer account": {
    "hi": "फ्रीलांसर खाता",
    "mr": "फ्रीलान्सर खाते"
  },
  "CLIENT WORKSPACE / OVERVIEW": {
    "hi": "क्लाइंट कार्यक्षेत्र / जानकारी",
    "mr": "क्लायंट कार्यक्षेत्र / आढावा"
  },
  "FREELANCER WORKSPACE / OVERVIEW": {
    "hi": "फ्रीलांसर कार्यक्षेत्र / जानकारी",
    "mr": "फ्रीलान्सर कार्यक्षेत्र / आढावा"
  },
  "WORKSPACE 003": {
    "hi": "कार्यक्षेत्र 003",
    "mr": "कार्यक्षेत्र 003"
  },
  "Verified by your account record": {
    "hi": "खाते के रिकॉर्ड से सत्यापित",
    "mr": "खात्याच्या नोंदीतून पडताळलेले"
  },
  "ACCOUNT TYPE": {
    "hi": "खाते का प्रकार",
    "mr": "खात्याचा प्रकार"
  },
  "Browse freelance talent": {
    "hi": "फ्रीलांसर खोजें",
    "mr": "फ्रीलान्सर शोधा"
  },
  "FREELANCERS": {
    "hi": "फ्रीलांसर",
    "mr": "फ्रीलान्सर"
  },
  "Visible in the directory": {
    "hi": "निर्देशिका में दिखाई देते हैं",
    "mr": "निर्देशिकेत दिसणारे"
  },
  "JPG, PNG or WebP · Original and uploaded image must be 10–200 KB · Choose your crop before uploading": {
    "hi": "JPG, PNG या WebP · मूल और अपलोड की गई छवि 10–200 KB · अपलोड से पहले क्रॉप चुनें",
    "mr": "JPG, PNG किंवा WebP · मूळ व अपलोड केलेला फोटो 10–200 KB · अपलोडपूर्वी क्रॉप निवडा"
  },
  "(optional)": {
    "hi": "(वैकल्पिक)",
    "mr": "(ऐच्छिक)"
  },
  "Your name": {
    "hi": "आपका नाम",
    "mr": "तुमचे नाव"
  },
  "Filter by category": {
    "hi": "श्रेणी से फ़िल्टर करें",
    "mr": "श्रेणीनुसार फिल्टर करा"
  },
  "Filter by skill": {
    "hi": "कौशल से फ़िल्टर करें",
    "mr": "कौशल्यानुसार फिल्टर करा"
  },
  "Filter by experience": {
    "hi": "अनुभव से फ़िल्टर करें",
    "mr": "अनुभवानुसार फिल्टर करा"
  },
  "Filter by availability": {
    "hi": "उपलब्धता से फ़िल्टर करें",
    "mr": "उपलब्धतेनुसार फिल्टर करा"
  },
  "Real one-to-one conversations aren't enabled yet. No fictional users, chats, or automatic replies.": {
    "hi": "निजी संदेश अभी उपलब्ध नहीं हैं। कोई नकली उपयोगकर्ता, चैट या स्वतः उत्तर नहीं दिखाए जाते।",
    "mr": "वैयक्तिक संदेश अद्याप उपलब्ध नाहीत. बनावट वापरकर्ते, चॅट किंवा स्वयंचलित उत्तरे नाहीत."
  },
  "MY PROJECTS": {
    "hi": "मेरे प्रोजेक्ट",
    "mr": "माझे प्रकल्प"
  },
  "PUBLIC PROFILE": {
    "hi": "सार्वजनिक प्रोफ़ाइल",
    "mr": "सार्वजनिक प्रोफाइल"
  },
  "Discoverable by members": {
    "hi": "सदस्य खोज सकते हैं",
    "mr": "सदस्यांना शोधता येते"
  },
  "Keep your best work together.": {
    "hi": "अपना बेहतरीन काम एक जगह रखें।",
    "mr": "तुमचे उत्कृष्ट काम एकत्र ठेवा."
  },
  "Explore 50 skills across 15 categories. Search for a skill or choose a field to find freelancers.": {
    "hi": "15 श्रेणियों में 50 कौशल खोजें। फ्रीलांसर खोजने के लिए कौशल लिखें या क्षेत्र चुनें।",
    "mr": "15 श्रेणींमधील 50 कौशल्ये पाहा. फ्रीलान्सर शोधण्यासाठी कौशल्य लिहा किंवा क्षेत्र निवडा."
  },
  "Choose from 50 skills": {
    "hi": "50 कौशलों में से चुनें",
    "mr": "50 कौशल्यांमधून निवडा"
  },
  "Add skill": {
    "hi": "कौशल जोड़ें",
    "mr": "कौशल्य जोडा"
  },
  "Or type your own skills": {
    "hi": "या अपने कौशल लिखें",
    "mr": "किंवा तुमची कौशल्ये लिहा"
  },
  "Project links": {
    "hi": "प्रोजेक्ट लिंक",
    "mr": "प्रकल्पाच्या लिंक्स"
  },
  "+ Add another link": {
    "hi": "+ एक और लिंक जोड़ें",
    "mr": "+ आणखी एक लिंक जोडा"
  },
  "Remove": {
    "hi": "हटाएँ",
    "mr": "काढा"
  },
  "Search categories or skills": {
    "hi": "श्रेणियाँ या कौशल खोजें",
    "mr": "श्रेणी किंवा कौशल्ये शोधा"
  },
  "Press Enter or separate skills with commas. Select a tag to remove it.": {
    "hi": "Enter दबाएँ या कौशलों को अल्पविराम से अलग करें। हटाने के लिए टैग चुनें।",
    "mr": "Enter दाबा किंवा कौशल्यांमध्ये स्वल्पविराम द्या. काढण्यासाठी टॅग निवडा."
  },
  "Use one public URL per row. Links with contact details may be hidden on published profiles.": {
    "hi": "हर पंक्ति में एक सार्वजनिक लिंक लिखें। संपर्क जानकारी वाले लिंक छिपाए जा सकते हैं।",
    "mr": "प्रत्येक ओळीत एक सार्वजनिक लिंक द्या. संपर्क माहिती असलेल्या लिंक्स लपवल्या जाऊ शकतात."
  },
  "Main category": {
    "hi": "मुख्य श्रेणी",
    "mr": "मुख्य श्रेणी"
  },
  "YOUR WORK / 003": {
    "hi": "आपका काम / 003",
    "mr": "तुमचे काम / 003"
  },
  "(optional, https://)": {
    "hi": "(वैकल्पिक, https://)",
    "mr": "(ऐच्छिक, https://)"
  },
  "Loading projects…": {
    "hi": "प्रोजेक्ट लोड हो रहे हैं…",
    "mr": "प्रकल्प लोड होत आहेत…"
  },
  "← Back to Explore Freelancers": {
    "hi": "← फ्रीलांसर खोज पर वापस",
    "mr": "← फ्रीलान्सर शोधाकडे परत"
  },
  "PUBLIC PROFILE / VIEW ONLY": {
    "hi": "सार्वजनिक प्रोफ़ाइल / केवल देखें",
    "mr": "सार्वजनिक प्रोफाइल / फक्त पाहण्यासाठी"
  },
  "Loading the public profile…": {
    "hi": "सार्वजनिक प्रोफ़ाइल लोड हो रही है…",
    "mr": "सार्वजनिक प्रोफाइल लोड होत आहे…"
  },
  "VEYRO / PUBLIC PORTFOLIO": {
    "hi": "VEYRO / सार्वजनिक पोर्टफोलियो",
    "mr": "VEYRO / सार्वजनिक पोर्टफोलिओ"
  },
  "About this freelancer": {
    "hi": "इस फ्रीलांसर के बारे में",
    "mr": "या फ्रीलान्सरबद्दल"
  },
  "ABOUT / CREATOR": {
    "hi": "परिचय / निर्माता",
    "mr": "परिचय / निर्माता"
  },
  "Portfolio projects": {
    "hi": "पोर्टफोलियो प्रोजेक्ट",
    "mr": "पोर्टफोलिओ प्रकल्प"
  },
  "PROJECTS": {
    "hi": "प्रोजेक्ट",
    "mr": "प्रकल्प"
  },
  "Privacy by design.": {
    "hi": "डिज़ाइन से ही गोपनीयता।",
    "mr": "रचनेतच गोपनीयता."
  },
  "This page contains the freelancer's published work only. Private account details such as email and phone number are not available here. Editing is available only in the freelancer's own dashboard.": {
    "hi": "इस पेज पर केवल प्रकाशित काम दिखता है। ईमेल और फोन जैसी निजी जानकारी नहीं दिखाई जाती। संपादन केवल फ्रीलांसर के अपने डैशबोर्ड में संभव है।",
    "mr": "या पानावर फक्त प्रकाशित काम दिसते. ईमेल व फोनसारखी खासगी माहिती येथे दिसत नाही. बदल फक्त फ्रीलान्सर स्वतःच्या डॅशबोर्डवर करू शकतो."
  },
  "YOUR ACCOUNT / VEYRO": {
    "hi": "आपका खाता / VEYRO",
    "mr": "तुमचे खाते / VEYRO"
  },
  "Opening your workspace": {
    "hi": "आपका कार्यक्षेत्र खोला जा रहा है",
    "mr": "तुमचे कार्यक्षेत्र उघडत आहोत"
  },
  "Checking your session and account type…": {
    "hi": "आपका सत्र और खाता प्रकार जाँचा जा रहा है…",
    "mr": "तुमचे सत्र आणि खात्याचा प्रकार तपासत आहोत…"
  },
  "Go to login ↗": {
    "hi": "लॉग इन पर जाएँ ↗",
    "mr": "लॉग इनकडे जा ↗"
  }
});
UI_TEXT["Profiles and portfolios are available now. Real-time messaging is planned for a future phase."] = {hi:"प्रोफ़ाइल और पोर्टफोलियो अभी उपलब्ध हैं। रियल-टाइम मैसेजिंग अगले चरण में जोड़ी जाएगी।",mr:"प्रोफाइल आणि पोर्टफोलिओ आता उपलब्ध आहेत. रिअल-टाइम मेसेजिंग पुढील टप्प्यात जोडले जाईल."};

// Privacy, terms and other fixed-page labels.
Object.assign(UI_TEXT, {
  "001 / 015": {
    "hi": "001 / 015",
    "mr": "001 / 015"
  },
  "maker": {
    "hi": "निर्माता",
    "mr": "निर्माता"
  },
  "FREE / LNZ": {
    "hi": "FREE / LNZ",
    "mr": "FREE / LNZ"
  },
  "Sign out ↗": {
    "hi": "साइन आउट ↗",
    "mr": "साइन आउट ↗"
  },
  "DISCOVERABILITY": {
    "hi": "खोज में दृश्यता",
    "mr": "शोधात दृश्यमानता"
  },
  "Publishing shares your chosen photo, name, headline, bio, skills, category, location, and portfolio projects with signed-in members. Your email and private account records remain hidden. Switch this off to hide your public page.": {
    "hi": "प्रकाशित करने पर आपकी फ़ोटो, नाम, परिचय, कौशल, श्रेणी, स्थान और पोर्टफोलियो लॉग इन किए सदस्यों को दिखाई देंगे। ईमेल और निजी जानकारी छिपी रहेगी। अपनी सार्वजनिक प्रोफ़ाइल छिपाने के लिए इसे बंद करें।",
    "mr": "प्रकाशित केल्यावर फोटो, नाव, परिचय, कौशल्ये, श्रेणी, ठिकाण आणि पोर्टफोलिओ लॉग इन केलेल्या सदस्यांना दिसेल. ईमेल आणि खासगी नोंदी लपवलेल्या राहतील. सार्वजनिक प्रोफाइल लपवण्यासाठी हे बंद करा."
  },
  "Deletes your Veyro profile, private portfolios, published data and saved freelancers. This cannot be undone. Previously uploaded Cloudinary images may remain on Cloudinary until an administrator removes them.": {
    "hi": "आपकी Veyro प्रोफ़ाइल, निजी पोर्टफोलियो, प्रकाशित डेटा और सेव किए गए फ्रीलांसर हट जाएँगे। इसे वापस नहीं किया जा सकता। पुराने Cloudinary चित्र प्रशासक के हटाने तक बने रह सकते हैं।",
    "mr": "तुमचे Veyro प्रोफाइल, खासगी पोर्टफोलिओ, प्रकाशित माहिती आणि जतन केलेले फ्रीलान्सर हटवले जातील. हे पूर्ववत करता येणार नाही. जुने Cloudinary फोटो प्रशासकाने काढेपर्यंत राहू शकतात."
  },
  "Phase 3.3 student-project draft · Updated 15 November 2026": {
    "hi": "चरण 3.3 छात्र-प्रोजेक्ट मसौदा · 15 नवंबर 2026 को अपडेट",
    "mr": "टप्पा 3.3 विद्यार्थी-प्रकल्प मसुदा · 15 नोव्हेंबर 2026 रोजी अद्ययावत"
  },
  "This is a student-project draft. Review it against your actual data collection and legal obligations before public launch.": {
    "hi": "यह छात्र परियोजना का मसौदा है। सार्वजनिक लॉन्च से पहले वास्तविक डेटा संग्रह और कानूनी ज़िम्मेदारियों के अनुसार इसकी समीक्षा करें।",
    "mr": "हा विद्यार्थी प्रकल्पाचा मसुदा आहे. सार्वजनिक लाँचपूर्वी प्रत्यक्ष डेटा संकलन व कायदेशीर जबाबदाऱ्या तपासून सुधारणा करा."
  },
  "This is a student-project draft, not a professionally reviewed legal policy. Review and adapt it before any public launch.": {
    "hi": "यह छात्र परियोजना का मसौदा है, कानूनी विशेषज्ञ द्वारा जाँची गई नीति नहीं। सार्वजनिक लॉन्च से पहले इसकी समीक्षा करें।",
    "mr": "हा विद्यार्थी प्रकल्पाचा मसुदा आहे; तज्ज्ञांनी तपासलेला कायदेशीर दस्तऐवज नाही. सार्वजनिक लाँचपूर्वी त्याचा आढावा घ्या."
  },
  "1. What we collect": {
    "hi": "1. हम क्या जानकारी लेते हैं",
    "mr": "1. आम्ही कोणती माहिती गोळा करतो"
  },
  "When you register, Firebase Authentication processes your email address, sign-in provider and authentication credentials. Veyro stores your account ID, email, display name, account type, signup date, and terms acceptance metadata in Cloud Firestore.": {
    "hi": "रजिस्ट्रेशन पर Firebase Authentication आपका ईमेल, लॉगिन प्रदाता और प्रमाणीकरण विवरण संभालता है। Veyro आपका अकाउंट ID, ईमेल, प्रदर्शित नाम, अकाउंट प्रकार, पंजीकरण तिथि और शर्तें स्वीकारने का रिकॉर्ड Firestore में रखता है।",
    "mr": "नोंदणीवेळी Firebase Authentication तुमचा ईमेल, लॉगिन प्रदाता व प्रमाणीकरण तपशील हाताळते. Veyro तुमचा खाते ID, ईमेल, दिसणारे नाव, खात्याचा प्रकार, नोंदणी तारीख व अटी मान्यतेची नोंद Firestore मध्ये ठेवते."
  },
  "2. How we use information": {
    "hi": "2. जानकारी का उपयोग",
    "mr": "2. माहितीचा वापर"
  },
  "We use these details to authenticate you, remember your session if you choose, identify your Freelancer or Client account type, and prepare your account for future platform features.": {
    "hi": "इस जानकारी से हम आपकी पहचान सत्यापित करते हैं, चुने जाने पर सत्र याद रखते हैं और फ्रीलांसर या क्लाइंट खाते की पहचान करते हैं।",
    "mr": "या माहितीचा वापर ओळख पडताळणे, निवडल्यास सत्र लक्षात ठेवणे आणि फ्रीलान्सर किंवा क्लायंट खाते ओळखणे यासाठी होतो."
  },
  "3. Profile photos": {
    "hi": "3. प्रोफ़ाइल फ़ोटो",
    "mr": "3. प्रोफाइल फोटो"
  },
  "Members can select and crop a profile photo. Veyro checks that both the original and processed image are between 10–200 KB in the browser before uploading the processed image to Cloudinary. The image URL is stored in Firestore. Removing or replacing a photo does not automatically delete the Cloudinary asset; the project team must manage hosted images separately.": {
    "hi": "सदस्य प्रोफ़ाइल फ़ोटो चुनकर क्रॉप कर सकते हैं। Cloudinary पर अपलोड से पहले Veyro ब्राउज़र में मूल और तैयार फ़ोटो दोनों का आकार 10–200 KB जाँचता है। तस्वीर का URL Firestore में रखा जाता है। फ़ोटो हटाने या बदलने पर Cloudinary की पुरानी फ़ाइल अपने आप नहीं मिटती; टीम को उसे अलग से संभालना होगा।",
    "mr": "सदस्य प्रोफाइल फोटो निवडून क्रॉप करू शकतात. Cloudinary वर अपलोड करण्यापूर्वी Veyro ब्राउझरमध्ये मूळ व तयार फोटो दोन्ही 10–200 KB आहेत का हे तपासते. फोटोचा URL Firestore मध्ये साठवला जातो. फोटो काढल्यावर किंवा बदलल्यावर Cloudinary वरील जुनी फाइल आपोआप हटत नाही; टीमने ती वेगळी व्यवस्थापित करावी."
  },
  "4. Public freelancer profiles": {
    "hi": "4. सार्वजनिक फ्रीलांसर प्रोफ़ाइल",
    "mr": "4. सार्वजनिक फ्रीलान्सर प्रोफाइल"
  },
  "Only freelancers who choose to publish appear in Explore. Published details include the chosen avatar, display name, headline, bio, location, skills, category, and portfolio project information. Email and private account data are not copied into these public records. We attempt to hide contact details inadvertently entered into public text, but members should avoid putting contact details in publicly shared fields. Signed-in users may view these read-only profiles; clients do not have public profiles.": {
    "hi": "केवल प्रकाशित करने वाले फ्रीलांसर ही Explore में दिखते हैं। सार्वजनिक विवरण में फ़ोटो, नाम, शीर्षक, परिचय, स्थान, कौशल, श्रेणी और पोर्टफोलियो शामिल हैं। ईमेल और निजी खाता डेटा सार्वजनिक रिकॉर्ड में नहीं रखा जाता। सदस्य सार्वजनिक फ़ील्ड में संपर्क जानकारी डालने से बचें। लॉग इन सदस्य ये प्रोफ़ाइल देख सकते हैं; क्लाइंट की सार्वजनिक प्रोफ़ाइल नहीं होती।",
    "mr": "फक्त प्रकाशित करणारे फ्रीलान्सर Explore मध्ये दिसतात. सार्वजनिक माहितीत फोटो, नाव, मथळा, परिचय, ठिकाण, कौशल्ये, श्रेणी आणि पोर्टफोलिओ असतो. ईमेल व खासगी खाते माहिती सार्वजनिक नोंदीत नसते. सदस्यांनी सार्वजनिक भागात संपर्क माहिती देऊ नये. लॉग इन केलेले सदस्य हे प्रोफाइल पाहू शकतात; क्लायंटची सार्वजनिक प्रोफाइल नसते."
  },
  "5. Google sign-in": {
    "hi": "5. Google से लॉग इन",
    "mr": "5. Google ने लॉग इन"
  },
  "Google sign-in uses Firebase Authentication and Google’s identity service. Veyro does not ask for access to your Gmail inbox and does not receive your Google password.": {
    "hi": "Google लॉगिन Firebase Authentication और Google की पहचान सेवा के ज़रिए होता है। Veyro आपके Gmail इनबॉक्स का एक्सेस या Google पासवर्ड नहीं माँगता।",
    "mr": "Google लॉगिन Firebase Authentication आणि Google च्या ओळख सेवेद्वारे होते. Veyro तुमच्या Gmail इनबॉक्सचा प्रवेश किंवा Google पासवर्ड मागत नाही."
  },
  "6. Data access and security": {
    "hi": "6. डेटा एक्सेस और सुरक्षा",
    "mr": "6. डेटा प्रवेश आणि सुरक्षा"
  },
  "Private account and editable portfolio records are owner-only. A separate, allowlisted public profile and project collection is readable only to signed-in members while the freelancer has opted in. We do not put passwords in Firestore.": {
    "hi": "निजी खाते और संपादन योग्य पोर्टफोलियो केवल मालिक के लिए हैं। अलग सार्वजनिक प्रोफ़ाइल और प्रोजेक्ट संग्रह उन्हीं लॉग इन सदस्यों को दिखाई देता है, जब फ्रीलांसर ने प्रकाशन चुना हो। पासवर्ड Firestore में नहीं रखे जाते।",
    "mr": "खासगी खाते आणि संपादनयोग्य पोर्टफोलिओ फक्त मालकासाठी आहेत. वेगळा सार्वजनिक प्रोफाइल व प्रकल्प संग्रह फ्रीलान्सरने प्रकाशन निवडले असता लॉग इन सदस्यांनाच दिसतो. पासवर्ड Firestore मध्ये ठेवले जात नाहीत."
  },
  "7. Retention and contact": {
    "hi": "7. डेटा रखना और संपर्क",
    "mr": "7. माहिती जतन करणे आणि संपर्क"
  },
  "You can request account deletion from your dashboard Settings. Because deletion is performed by client-side steps, interruptions can leave data behind, including Cloudinary image assets. A public launch needs reliable server-side deletion, clear retention periods and a working support contact.": {
    "hi": "आप डैशबोर्ड Settings से खाता हटाने का अनुरोध कर सकते हैं। यह प्रक्रिया ब्राउज़र में चलती है, इसलिए रुकावट से Cloudinary तस्वीरें समेत कुछ डेटा बच सकता है। सार्वजनिक लॉन्च से पहले भरोसेमंद सर्वर-आधारित हटाने की प्रक्रिया, स्पष्ट डेटा अवधियों और सहायता संपर्क की ज़रूरत है।",
    "mr": "तुम्ही डॅशबोर्ड Settings मधून खाते हटवण्याची विनंती करू शकता. ही प्रक्रिया ब्राउझरमध्ये चालते, त्यामुळे अडथळा आल्यास Cloudinary फोटोंसह काही माहिती उरू शकते. सार्वजनिक लाँचपूर्वी विश्वासार्ह सर्व्हरद्वारे हटवणे, स्पष्ट जतन कालावधी व कार्यरत मदत संपर्क आवश्यक आहे."
  },
  "1. About Veyro": {
    "hi": "1. Veyro के बारे में",
    "mr": "1. Veyro बद्दल"
  },
  "Veyro is a student-built freelance portfolio and discovery project. It currently supports accounts, profiles, portfolio projects and freelancer search. Real-time messaging is planned for a future phase.": {
    "hi": "Veyro छात्रों का बनाया फ्रीलांस पोर्टफोलियो और खोज प्रोजेक्ट है। अभी इसमें खाते, प्रोफ़ाइल, प्रोजेक्ट और फ्रीलांसर खोज उपलब्ध हैं। रियल-टाइम मैसेजिंग भविष्य के चरण में जोड़ी जाएगी।",
    "mr": "Veyro हा विद्यार्थ्यांनी बनवलेला फ्रीलान्स पोर्टफोलिओ व शोध प्रकल्प आहे. सध्या खाते, प्रोफाइल, प्रकल्प आणि फ्रीलान्सर शोध उपलब्ध आहे. रिअल-टाइम मेसेजिंग पुढील टप्प्यात जोडले जाईल."
  },
  "2. Accounts": {
    "hi": "2. खाते",
    "mr": "2. खाती"
  },
  "Provide accurate information, keep your password private, and use your own account. At registration you choose Freelancer or Client; this selection is attached to your account. Do not impersonate others or misuse the platform.": {
    "hi": "सही जानकारी दें, पासवर्ड निजी रखें और अपना ही खाता उपयोग करें। रजिस्ट्रेशन पर चुनी गई फ्रीलांसर या क्लाइंट भूमिका खाते से जुड़ी रहती है। दूसरे की पहचान न अपनाएँ और प्लेटफ़ॉर्म का दुरुपयोग न करें।",
    "mr": "अचूक माहिती द्या, पासवर्ड गुप्त ठेवा आणि स्वतःचेच खाते वापरा. नोंदणीवेळी निवडलेली फ्रीलान्सर किंवा क्लायंट भूमिका खात्याशी जोडली जाते. दुसऱ्याची ओळख वापरू नका किंवा व्यासपीठाचा गैरवापर करू नका."
  },
  "3. Acceptable use": {
    "hi": "3. स्वीकार्य उपयोग",
    "mr": "3. योग्य वापर"
  },
  "Do not upload unlawful, abusive, misleading or infringing content, attempt unauthorized access, or interfere with other users' accounts or the website.": {
    "hi": "गैरकानूनी, अपमानजनक, भ्रामक या अधिकारों का उल्लंघन करने वाली सामग्री अपलोड न करें। बिना अनुमति एक्सेस या दूसरे खातों/वेबसाइट में दखल न दें।",
    "mr": "बेकायदेशीर, अपमानास्पद, दिशाभूल करणारा किंवा अधिकारभंग करणारा मजकूर अपलोड करू नका. परवानगीशिवाय प्रवेश घेऊ नका किंवा इतरांची खाती/वेबसाइटमध्ये हस्तक्षेप करू नका."
  },
  "4. Content and intellectual property": {
    "hi": "4. सामग्री और बौद्धिक संपदा",
    "mr": "4. मजकूर आणि बौद्धिक संपदा"
  },
  "You remain responsible for materials you choose to share. Do not post work you do not own or lack permission to use. Any future public portfolio features will require appropriate content rules.": {
    "hi": "आपके साझा किए काम की ज़िम्मेदारी आपकी है। बिना स्वामित्व या अनुमति वाला काम पोस्ट न करें। सार्वजनिक पोर्टफोलियो में उचित सामग्री नियम लागू होने चाहिए।",
    "mr": "तुम्ही शेअर केलेल्या कामाची जबाबदारी तुमची आहे. मालकी किंवा परवानगी नसलेले काम पोस्ट करू नका. सार्वजनिक पोर्टफोलिओसाठी योग्य मजकूर नियम आवश्यक आहेत."
  },
  "5. Service limitations": {
    "hi": "5. सेवा की सीमाएँ",
    "mr": "5. सेवेच्या मर्यादा"
  },
  "Veyro is a student project under development and may change, pause or contain bugs. Payments, bookings and real-time messaging are not yet available.": {
    "hi": "Veyro निर्माणाधीन छात्र प्रोजेक्ट है; इसमें बदलाव, रुकावट या बग हो सकते हैं। भुगतान, बुकिंग और रियल-टाइम मैसेजिंग अभी उपलब्ध नहीं हैं।",
    "mr": "Veyro हा विकासाधीन विद्यार्थी प्रकल्प आहे; बदल, खंड किंवा त्रुटी असू शकतात. पेमेंट, बुकिंग आणि रिअल-टाइम मेसेजिंग अद्याप उपलब्ध नाहीत."
  },
  "6. Contact and changes": {
    "hi": "6. संपर्क और बदलाव",
    "mr": "6. संपर्क आणि बदल"
  },
  "Before launch, the project team should add a real support contact, legal jurisdiction, and version-change process to these terms.": {
    "hi": "सार्वजनिक लॉन्च से पहले टीम को इन शर्तों में सहायता संपर्क, लागू कानून और बदलाव की प्रक्रिया जोड़नी चाहिए।",
    "mr": "सार्वजनिक लाँचपूर्वी टीमने या अटींमध्ये मदत संपर्क, लागू कायदे व बदल प्रक्रिया जोडावी."
  }
});
// Labels generated by portfolio and directory renderers.
Object.assign(UI_TEXT, {
  "Edit": {hi:"संपादित करें",mr:"संपादित करा"},
  "Delete": {hi:"हटाएँ",mr:"हटवा"},
  "Open project ↗": {hi:"प्रोजेक्ट खोलें ↗",mr:"प्रकल्प उघडा ↗"},
  "Visit project ↗": {hi:"प्रोजेक्ट देखें ↗",mr:"प्रकल्प पहा ↗"},
  "Your profile is complete!": {hi:"आपकी प्रोफ़ाइल पूरी हो गई!",mr:"तुमचे प्रोफाइल पूर्ण झाले!"},
  "Unavailable freelancer": {hi:"फ्रीलांसर उपलब्ध नहीं",mr:"फ्रीलान्सर उपलब्ध नाही"},
  "This profile is hidden or has been removed.": {hi:"यह प्रोफ़ाइल छिपाई गई है या हटा दी गई है।",mr:"हे प्रोफाइल लपवले आहे किंवा काढून टाकले आहे."}
});
const LANGUAGES = new Set(["en", "hi", "mr"]);
function preference(key, fallback) {
  try { return localStorage.getItem(`freelanzo_${key}`) || fallback; }
  catch { return fallback; }
}
function storePreference(key, value) {
  try { localStorage.setItem(`freelanzo_${key}`, value); } catch { /* storage disabled */ }
}
let language = preference("language", "en");
if (!LANGUAGES.has(language)) language = "en";
let theme = preference("theme", "light");
if (!["light", "dark"].includes(theme)) theme = "light";
document.documentElement.dataset.theme = theme;
document.documentElement.lang = language;

// Translation works on text nodes, not innerHTML; user-entered content is never injected.
const originals = new WeakMap();
const outputs = new WeakMap();
const attributeOriginals = new WeakMap();
const attributeOutputs = new WeakMap();

function localizeEnglish(original) {
  if (language === "en") return original;
  const known = UI_TEXT[original]?.[language];
  if (known) return known;
  // Dynamic category counts and login prompts are generated by script.js.
  let match = original.match(/^Showing (\d+) of (\d+) categories$/);
  if (match) return language === "hi"
    ? `${match[1]} / ${match[2]} श्रेणियाँ दिखाई जा रही हैं`
    : `${match[1]} / ${match[2]} श्रेणी दाखवत आहोत`;
  match = original.match(/^(\d+) unread(?: messages)?$/);
  if (match) return language === "hi" ? `${match[1]} अपठित संदेश` : `${match[1]} न वाचलेले संदेश`;
  match = original.match(/^(\d+) saved freelancers?$/);
  if (match) return language === "hi" ? `${match[1]} फ्रीलांसर सेव किए गए` : `${match[1]} फ्रीलान्सर जतन केले`;
  match = original.match(/^Next: (.+)$/);
  if (match) {
    const fields = match[1].split(", ").map(value => {
      const trailing = value.endsWith("…") ? "…" : "";
      const field = trailing ? value.slice(0, -1) : value;
      return (UI_TEXT[field]?.[language] || field) + trailing;
    });
    return (language === "hi" ? "अगला कदम: " : "पुढचे पाऊल: ") + fields.join(", ");
  }
  match = original.match(/^Sign up or log in to see (.+) freelancers\.$/);
  if (match) {
    const category = UI_TEXT[match[1]]?.[language] || match[1];
    return language === "hi"
      ? `${category} के फ्रीलांसर देखने के लिए साइन अप या लॉग इन करें।`
      : `${category} मधील फ्रीलान्सर पाहण्यासाठी नोंदणी करा किंवा लॉग इन करा.`;
  }
  return original;
}

function translateAttribute(element, name) {
  let originals = attributeOriginals.get(element);
  if (!originals) { originals = {}; attributeOriginals.set(element, originals); }
  let outputs = attributeOutputs.get(element);
  if (!outputs) { outputs = {}; attributeOutputs.set(element, outputs); }
  const current = element.getAttribute(name);
  if (current === null) return;
  if (!(name in originals) || current !== outputs[name]) originals[name] = current;
  const translated = localizeEnglish(originals[name]);
  outputs[name] = translated;
  if (translated !== current) element.setAttribute(name, translated);
}
const skipSelector = 'script, style, noscript, code, [data-no-translate], .freelancer-card, .portfolio-card, .public-project-card, .chat-message-text, .chat-contract, #chat-inbox-list, #chat-person-name, #preview-name, #header-name, #sidebar-name, #welcome-name, #public-name, #public-bio, #public-headline, #public-skills, #settings-email, #account-email, #account-name';
function translateNode(textNode) {
  const parent = textNode.parentElement;
  if (!parent) return;
  if (parent.closest(skipSelector)) {
    // Preserve user-written profile and project data, but translate their UI actions.
    const inCard = parent.closest('.freelancer-card, .portfolio-card, .public-project-card');
    const allowedUI = parent.closest('.btn-save-freelancer, .view-public-profile, .portfolio-actions, .public-project-link, .freelancer-meta, .freelancer-category, .card-category');
    if (!inCard || !allowedUI) return;
  }
  const current = textNode.nodeValue;
  let original = originals.get(textNode);
  if (original === undefined || current !== outputs.get(textNode)) {
    original = current;
    originals.set(textNode, original);
  }
  const trimmed = original.trim();
  if (!trimmed) { outputs.set(textNode, current); return; }
  const translated = localizeEnglish(trimmed);
  const next = original.replace(trimmed, translated);
  outputs.set(textNode, next);
  if (next !== current) textNode.nodeValue = next;
}
function translatePage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let textNode;
  while ((textNode = walker.nextNode())) translateNode(textNode);
  for (const element of document.querySelectorAll('[placeholder],[aria-label],[title]')) {
    for (const name of ['placeholder', 'aria-label', 'title']) {
      if (element.hasAttribute(name)) translateAttribute(element, name);
    }
  }
  document.documentElement.lang = language;
}
function createPreferences() {
  const host = document.querySelector('.header-inner') || document.querySelector('.auth-topbar-inner') || document.querySelector('.auth-topbar') || document.body;
  const wrapper = document.createElement('div');
  wrapper.className = 'ui-preference-controls';
  wrapper.setAttribute('aria-label', 'Appearance and language preferences');
  const select = document.createElement('select');
  select.className = 'ui-language-select';
  select.setAttribute('aria-label', 'Language');
  for (const [value,label] of [['en','English'],['hi','हिन्दी'],['mr','मराठी']]) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    select.append(option);
  }
  select.value = language;
  select.addEventListener('change', () => {
    language = select.value;
    storePreference('language', language);
    translatePage();
    window.dispatchEvent(new CustomEvent('veyro:language-change', { detail: { language } }));
  });
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'ui-theme-toggle';
  const updateToggle = () => {
    toggle.textContent = theme === 'dark' ? '☀' : '☾';
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.title = theme === 'dark' ? 'Light mode' : 'Dark mode';
  };
  updateToggle();
  toggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    storePreference('theme', theme);
    updateToggle();
  });
  window.VeyroPreferences = {
    t: localizeEnglish,
    getLanguage: () => language,
    getTheme: () => theme
  };
  wrapper.append(select, toggle);
  host.append(wrapper);
  translatePage();
  let scheduled = false;
  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(() => { scheduled = false; translatePage(); });
  });
  observer.observe(document.body, {subtree: true, childList: true, characterData: true});
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createPreferences, {once:true});
} else createPreferences();
