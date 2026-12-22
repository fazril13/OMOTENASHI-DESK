import { GuestScenario } from '../types/game';

export interface ChoiceEnglishBundle {
  textEn: string;
  guestReplyEn?: string;
  mistakeExplanationEn?: string;
  recommendedEn?: string;
}

export interface StepEnglishBundle {
  guestLineEn: string;
  pmsPromptHintEn?: string;
  choices?: Record<string, ChoiceEnglishBundle>;
}

export interface ScenarioEnglishBundle {
  titleEn: string;
  memoSummaryEn?: string;
  docNotesEn?: string;
  missingReasonEn?: string;
  resNotesEn?: string[];
  extrasEn?: string[];
  roomPlanLabelEn?: string;
  resRoomPlanLabelsEn?: string[];
  steps: Record<string, StepEnglishBundle>;
  keyPhrases: Array<{
    phraseEn: string;
    contextEn: string;
  }>;
}

export const SCENARIO_ENGLISH_TRANSLATIONS: Record<string, ScenarioEnglishBundle> = {
  'scn-smooth-checkin': {
    titleEn: 'Standard Check-In (Business Guest)',
    memoSummaryEn:
      'Standard check-in for a business guest with a Non-Smoking Single (1 night, ¥9,800). Verify photo ID, assign a clean Non-Smoking Single room, process Card payment, and issue a receipt.',
    docNotesEn: 'Tokyo Resident · Business Trip',
    resNotesEn: ['Single · Non-Smoking · 1 Night'],
    steps: {
      'step-1': {
        guestLineEn: "Good evening. My name is {guest_name}, and I'd like to check in today.",
        choices: {
          'c1-keigo': {
            textEn: 'Good evening, {guest_name}. Thank you very much for waiting.',
            guestReplyEn: 'Yes, thank you for helping with my reservation.',
          },
          'c1-baito': {
            textEn: 'Hey there, {guest_name}! Do you have a booking with us?',
            guestReplyEn: 'Oh, yes... I have a reservation.',
            mistakeExplanationEn:
              '[Too Casual] Greeting {guest_name} with "Hey there" sounds like casual banter among friends rather than front-desk hospitality.',
            recommendedEn: 'Welcome, {guest_name}. Thank you very much for waiting.',
          },
          'c1-sonkeigo-mix': {
            textEn: 'Greetings, {guest_name}. Your humble servant shall presently attend myself to you.',
            guestReplyEn: 'Excuse me? Yes, please go ahead.',
            mistakeExplanationEn:
              '[Stiff & Reversed Subject] Phrasing like "humble servant" and "attend myself" sounds unnatural. Use warm, clear hotel English.',
            recommendedEn: 'Welcome, {guest_name}. Let me check your reservation right away.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Do you need anything from me to check my reservation?',
        choices: {
          'c1b-keigo': {
            textEn: 'Certainly. May I please see your photo ID for verification?',
            guestReplyEn: 'Yes, here it is. Thank you very much.',
          },
          'c1b-sop-context': {
            textEn: 'We already have your booking number, so just your name is fine.',
            guestReplyEn: 'Oh... don\'t you need to see my photo ID for verification?',
            mistakeExplanationEn:
              '[ID Verification SOP Violation] Photo ID verification is always required at check-in, even with a booking number.',
            recommendedEn: 'Certainly. May I please see your photo ID for verification?',
          },
          'c1b-sonkeigo-mix': {
            textEn: 'I shall presently inspect myself regarding your photo identification card.',
            guestReplyEn: 'Excuse me? Anyway, here is my ID card.',
            mistakeExplanationEn:
              '[Reversed Subject] Staff inspect the guest\'s ID ("May I inspect your ID"), not themselves.',
            recommendedEn: 'May I please verify your photo ID?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'I reserved a Non-Smoking Single room for one night. How much is my total bill today?',
        choices: {
          'c2-calc-keigo': {
            textEn: 'You booked a Non-Smoking Single. Your room charge is ¥9,800.',
            guestReplyEn: 'Understood. So that is ¥9,800.',
          },
          'c2-calc-math': {
            textEn: 'Your Non-Smoking Single for one night comes to ¥14,800.',
            guestReplyEn:
              "Wait, ¥14,800 for one night in a Single? Isn't that the Double room rate?",
            mistakeExplanationEn:
              '[Rate Calculation Error] The Single room rate is ¥9,800/night, whereas ¥14,800 is the Double room rate! Always verify the room type in the PMS.',
            recommendedEn: 'Your stay for one night in a Single room is ¥9,800.',
          },
          'c2-calc-baito': {
            textEn: "So for the Single room thing, that's gonna be ¥9,800, okay?",
            guestReplyEn: 'Uh... sure, please go ahead with billing.',
            mistakeExplanationEn:
              '[Overly Casual Phrasing] Phrases like "Single room thing" and "gonna be" are too informal when quoting official hotel charges.',
            recommendedEn: 'Your room charge for one night is ¥9,800.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'Shall we go ahead and settle the payment now?',
        choices: {
          'c2b-keigo': {
            textEn: 'Yes, certainly. How would you like to settle the payment?',
            guestReplyEn: 'I would like to pay by credit card, please.',
          },
          'c2b-sop': {
            textEn: 'We accept cash only. Please pay ¥9,800 upfront right now.',
            guestReplyEn: "Wait, don't you accept cards? Credit card, please.",
            mistakeExplanationEn:
              '[Cashier SOP Violation] The hotel accepts both Credit Card and Cash. Never turn away credit card payments.',
            recommendedEn: 'How would you like to settle the payment today?',
          },
          'c2b-assumption': {
            textEn: 'Paying by credit card is fine, right? I\'ll run it on the terminal.',
            guestReplyEn: 'Oh, well... card is fine, though I wish you\'d asked first.',
            mistakeExplanationEn:
              '[Missing Confirmation] Never assume the guest\'s payment method; ask how they would like to settle the bill.',
            recommendedEn: 'How would you like to settle the payment today?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Credit card, please. Thank you for taking care of the check-in.',
        pmsPromptHintEn:
          'Open PMS: Verify ID in ID Verification, assign a clean Non-Smoking Single room in Room Rack, then process ¥9,800 Card payment and issue a receipt in Cashier & Receipt.',
      },
      'step-3': {
        guestLineEn: '(Waiting for the staff to hand over the receipt and room key...)',
        choices: {
          'c3-keigo': {
            textEn: 'Here are your receipt and key. Your room number is noted inside.',
            guestReplyEn: 'Yes, I see it. Where is the elevator located?',
          },
          'c3-sop-privacy': {
            textEn: 'Here is the key for Room 301 on the third floor.',
            guestReplyEn:
              'Oh, I feel uneasy hearing my room number out loud... Where is the elevator?',
            mistakeExplanationEn:
              '[Hotel Privacy SOP Violation] Front-desk staff must NEVER announce a room number out loud in the lobby for guest security. Point to the number inside the key folder instead.',
            recommendedEn: 'Here is your room key. Your room number is noted inside the folder.',
          },
          'c3-direction': {
            textEn: 'I will gladly receive your receipt and room key from you.',
            guestReplyEn: 'Wait, aren\'t you supposed to hand the key and receipt to me...?',
            mistakeExplanationEn:
              '[Reversed Direction] You are handing the receipt and key to the guest, not receiving them.',
            recommendedEn: 'Here is your receipt and room key. Please check your room number inside the holder.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'Could you tell me where the elevator is?',
        choices: {
          'c3b-keigo': {
            textEn: 'The elevator is to your left. Please enjoy your stay.',
            guestReplyEn: 'Thank you very much. Your service is very thoughtful and helpful!',
          },
          'c3b-time-sop': {
            textEn: 'The elevator is to your left. Breakfast service has already ended.',
            guestReplyEn: 'Oh... I only asked where the elevator was.',
            mistakeExplanationEn:
              '[Context & Guidance] Answer the guest\'s question clearly without volunteering unrelated or confusing closing notices.',
            recommendedEn: 'The elevator is to your left. Please enjoy a comfortable stay.',
          },
          'c3b-sonkeigo-mix': {
            textEn: 'The elevator modestly arrives to your left. Please enjoy resting.',
            guestReplyEn: 'Oh, on the left then. Thank you.',
            mistakeExplanationEn:
              '[Awkward Direction] Use "The elevator is to your left" for a fixed hotel facility.',
            recommendedEn: 'The elevator is to your left.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'May I please see your photo ID to verify your reservation?',
        contextEn: 'Politely requesting a photo ID at the front desk',
      },
      {
        phraseEn: 'Here is your room key; your room number is noted inside.',
        contextEn: 'Handing over the room key while protecting room number privacy',
      },
    ],
  },

  'scn-anomaly-typo': {
    titleEn: 'Reservation Anomaly (Name Typo & Double Booking)',
    memoSummaryEn:
      'Reservation anomaly: duplicate OTA entry (Double Booking) and a name typo (CATER vs CARTER). Cancel the duplicate in Reservations, flag the mismatch in ID Verification, and assign a clean Non-Smoking Double room.',
    docNotesEn: 'Valid Original Passport · Verify Name Spelling',
    resNotesEn: [
      'OTA Pre-paid · Check name spelling carefully!',
      'Duplicate OTA system entry (Double Booking)',
    ],
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me, I'm {guest_name}. I booked a Non-Smoking Double room for two nights.",
        choices: {
          'c1-keigo': {
            textEn: 'Welcome, {guest_name}. Please allow me to check your reservation.',
            guestReplyEn: 'Yes, please go ahead.',
          },
          'c1-sop-context': {
            textEn: 'Welcome! You are here to process your check-out today, right?',
            guestReplyEn: 'No, I just arrived to check in for my reservation...',
            mistakeExplanationEn:
              '[Context Error] Always verify whether the guest is checking in or checking out in the PMS before greeting.',
            recommendedEn: 'Welcome, {guest_name}. Let me check your reservation right away.',
          },
          'c1-sonkeigo-mix': {
            textEn: 'I shall humbly inspect the name you graciously confessed just now.',
            guestReplyEn: 'Excuse me? My name is {guest_name}.',
            mistakeExplanationEn:
              '[Stiff & Unnatural Phrasing] Words like "confessed" and "humbly inspect" sound awkward in modern hospitality.',
            recommendedEn: 'Certainly, {guest_name}. Let me look up your reservation right away.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Should I show you my identification document now?',
        choices: {
          'c1b-keigo': {
            textEn: 'Yes, please. May I inspect your passport for verification?',
            guestReplyEn: 'Certainly. Here is my passport.',
          },
          'c1b-time-baito': {
            textEn: 'Was I already able to hold onto your passport earlier?',
            guestReplyEn: 'No, I haven\'t handed it over yet. Here is my passport.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when politely requesting the guest\'s passport right now.',
            recommendedEn: 'May I please see your passport to verify your identity?',
          },
          'c1b-sonkeigo-mix': {
            textEn: 'I shall presently be observed inspecting my own passport right now.',
            guestReplyEn: 'Excuse me? Anyway, here is my passport.',
            mistakeExplanationEn:
              '[Reversed Subject] Ask to see the guest\'s passport ("May I please inspect your passport?").',
            recommendedEn: 'May I please inspect your passport?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'I already paid online through the booking site. Is everything confirmed?',
        pmsPromptHintEn:
          'Check PMS: (1) Cancel the duplicate booking in Reservations, (2) Flag the spelling mismatch (CATER vs CARTER) in ID Verification, (3) Assign a clean Non-Smoking Double room in Room Rack.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for an explanation of the reservation fix...)',
        choices: {
          'c3-keigo': {
            textEn: 'We corrected your name spelling and removed the duplicate booking.',
            guestReplyEn: "That's great. So I won't be charged twice, right?",
          },
          'c3-sop-error': {
            textEn: 'It was the booking site mistake. Please contact them directly instead.',
            guestReplyEn:
              'Wait, the hotel cannot help me with this at all? That is inconvenient...',
            mistakeExplanationEn:
              '[Hospitality SOP Violation] Blaming the OTA booking site and refusing to assist a guest at the front desk violates core hotel service standards.',
            recommendedEn:
              'I apologize for the inconvenience. We have corrected the record in our system right away.',
          },
          'c3-baito': {
            textEn: 'Sorry for the wait! The duplicate part got deleted for you.',
            guestReplyEn: "Umm... okay, so I won't be billed twice?",
            mistakeExplanationEn:
              '[Unprofessional Phrasing] Dismissing a duplicate booking with "the duplicate part got deleted" lacks reassurance and proper apology.',
            recommendedEn:
              'I apologize for the confusion. We have corrected the spelling and removed the duplicate entry.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'Is there any chance I will be double-charged on my card?',
        choices: {
          'c3b-keigo': {
            textEn: 'You will not be double-charged. Here are your passport and room key.',
            guestReplyEn:
              'Thank you for explaining everything so clearly and politely. That is a huge relief!',
          },
          'c3b-baito': {
            textEn: 'The billing part stays single. Here are your passport and key.',
            guestReplyEn: "Okay... so I definitely won't pay twice, right? Thanks.",
            mistakeExplanationEn:
              '[Unprofessional Phrasing] Phrases like "billing part stays single" sound robotic and unclear.',
            recommendedEn: 'You will not be double-charged. Here are your passport and room key.',
          },
          'c3b-direction': {
            textEn: 'There is no double charge. I will take custody of your passport.',
            guestReplyEn: 'Excuse me? You are returning my passport to me, right...?',
            mistakeExplanationEn:
              '[Reversed Direction] You are returning the passport to the guest, not taking it into custody.',
            recommendedEn: 'There is no double charge. Here is your passport and room key.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Please allow me a brief moment to check your reservation.',
        contextEn: 'Asking the guest to wait briefly while checking the PMS',
      },
      {
        phraseEn: 'I sincerely apologize for the confusion; we have resolved the issue.',
        contextEn: 'Reassuring the guest when resolving a reservation discrepancy',
      },
    ],
  },

  'scn-walkin-highfloor': {
    titleEn: 'Walk-In Guest (High Floor Request & Cash)',
    memoSummaryEn:
      'Walk-in guest requesting a High-Floor (5F+) Non-Smoking Single for 2 nights (¥19,600). Create Walk-in in Reservations, verify ID, assign a 5F/6F room, and process Cash ¥20,000 (¥400 change).',
    docNotesEn: 'Osaka Resident · Unexpected Business Visit',
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me, I don't have a reservation, but do you have a high-floor Non-Smoking Single for two nights?",
        choices: {
          'c1-keigo': {
            textEn: 'Certainly. Let me check our high-floor room availability right away.',
            guestReplyEn: 'Thank you. Can we register a new reservation now?',
          },
          'c1-sop-error': {
            textEn: 'Please pay ¥19,600 upfront first; I will check rooms afterward.',
            guestReplyEn:
              "Wait, why am I paying before you've even checked if a room is available?",
            mistakeExplanationEn:
              '[Walk-In SOP Violation] Never collect payment before checking room availability in the PMS, creating the Walk-in record, and verifying the guest\'s ID!',
            recommendedEn:
              'Let me first check room availability and register your reservation in our system.',
          },
          'c1-baito': {
            textEn: 'Yeah, no worries! Let me look up high-floor rooms for you.',
            guestReplyEn: 'Um... do you actually have a room available?',
            mistakeExplanationEn:
              '[Too Casual] "Yeah, no worries" is inappropriate when welcoming a walk-in guest at the reception desk.',
            recommendedEn: 'Certainly. Let me check our room availability right away.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Should I show you my photo ID for registration?',
        choices: {
          'c1b-keigo': {
            textEn: 'For new registration, may I please verify your photo ID?',
            guestReplyEn: "Yes, here is my driver's license. Thank you.",
          },
          'c1b-sop-context': {
            textEn: 'Since you seem like a regular, we can check ID at check-out.',
            guestReplyEn: 'Wait, don\'t you need my ID for registration right now? Here it is.',
            mistakeExplanationEn:
              '[ID Verification SOP Violation] Identity verification must always be completed during walk-in registration, never postponed.',
            recommendedEn: 'May I please hold your photo ID for guest registration?',
          },
          'c1b-sonkeigo-mix': {
            textEn: 'To register you, I shall honorably inspect my own driver license.',
            guestReplyEn: 'Huh? Anyway, here is my license.',
            mistakeExplanationEn:
              '[Reversed Subject] Staff verify the guest\'s license ("May I inspect your photo ID?"), not their own.',
            recommendedEn: 'May I please verify your driver license?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'Is a Non-Smoking Single on a high floor available? How much is the total for two nights?',
        choices: {
          'c2-calc-keigo': {
            textEn: 'A high-floor Non-Smoking Single is available; two nights total ¥19,600.',
            guestReplyEn: 'Understood. So the total is ¥19,600.',
          },
          'c2-calc-math': {
            textEn: 'At ¥9,800 per night, two nights come to ¥18,600 total.',
            guestReplyEn: "Wait... isn't ¥9,800 times two nights ¥19,600?",
            mistakeExplanationEn:
              '[Rate Calculation Error] 2 nights × ¥9,800 = ¥19,600, not ¥18,600! Always double-check the math before quoting a total.',
            recommendedEn: 'At ¥9,800 per night, the total for two nights is ¥19,600.',
          },
          'c2-calc-baito': {
            textEn: 'So the high-floor one is gonna be ¥19,600 for two nights, cool?',
            guestReplyEn: 'Yes, that amount is fine by me.',
            mistakeExplanationEn:
              '[Too Casual] Using "gonna be" and "cool?" sounds unprofessional when quoting room rates.',
            recommendedEn: 'The total for two nights is ¥19,600. Shall I proceed?',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'Could we proceed with the check-in at that rate?',
        choices: {
          'c2b-keigo': {
            textEn: 'Certainly. How would you like to settle the payment today?',
            guestReplyEn: 'May I pay in cash with ¥20,000?',
          },
          'c2b-sop': {
            textEn: 'Our hotel only accepts credit card payments at reception.',
            guestReplyEn: 'Wait, you take cash too, right? Here is ¥20,000.',
            mistakeExplanationEn:
              '[Cashier SOP Violation] The hotel accepts both Cash and Card. Never refuse valid cash payment.',
            recommendedEn: 'How would you like to settle the payment today?',
          },
          'c2b-time-baito': {
            textEn: 'Was cash going to be the payment method earlier?',
            guestReplyEn: 'Yes, I will pay ¥20,000 in cash.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when confirming a current payment preference.',
            recommendedEn: 'How would you like to settle your payment today?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Here is ¥20,000 in cash. Please process the payment and change.',
        pmsPromptHintEn:
          'In PMS: (1) Create Walk-in (Reservations: Single, Non-Smoking, 2 nights, High Floor), (2) Verify ID in ID Verification, (3) Assign a clean 5F/6F Single Non-Smoking room in Room Rack, (4) Process Cash ¥20,000 with exact ¥400 change & issue receipt in Cashier & Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the staff to hand over the change, receipt, and room key...)',
        choices: {
          'c3-keigo': {
            textEn: 'Here are your ¥400 change, receipt, and room key.',
            guestReplyEn: 'This was super helpful for a sudden business trip. Thank you!',
          },
          'c3-baito': {
            textEn: "Taken from ¥20,000, here's ¥400 back! Here's your stuff.",
            guestReplyEn: 'Okay, ¥400 change. Thanks.',
            mistakeExplanationEn:
              '[Convenience-Store Cashier Tone] Rushed, overly casual phrasing ("your stuff") without wishing the guest a pleasant stay.',
            recommendedEn: 'Here are your ¥400 change, receipt, and room key.',
          },
          'c3-direction': {
            textEn: 'I will receive ¥400 in change and your receipt from you.',
            guestReplyEn: 'Wait, the change is supposed to be handed to me, right...?',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the change and receipt to the guest instead of saying you receive them.',
            recommendedEn: 'Here is your ¥400 change, receipt, and room key.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Let me check our room availability and register your reservation.',
        contextEn: 'Promptly welcoming and assisting a walk-in guest',
      },
      {
        phraseEn: 'Here are your change, receipt, and room key. Enjoy your stay.',
        contextEn: 'Politely closing a cash payment transaction',
      },
    ],
  },

  'scn-forgot-id': {
    titleEn: 'Guest Forgot ID / Passport',
    memoSummaryEn:
      'Pre-paid guest forgot their ID at home and requests a quiet room. Flag Missing ID (NO_ID) in ID Verification after confirming phone & address, then assign a clean Quiet Non-Smoking Single room.',
    missingReasonEn:
      'Guest forgot to bring an ID/driver license/passport from home. Per hotel SOP, flag Missing ID (NO_ID) & verify contact details.',
    resNotesEn: ['Quiet Room requested · Pre-paid'],
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me, my name is {guest_name}. I already have a reservation, but I realized I left my ID at home...",
        choices: {
          'c1-keigo': {
            textEn: 'Thank you for coming, {guest_name}. I will log this for alternative verification.',
            guestReplyEn: 'Oh, what a relief! What information do you need from me?',
          },
          'c1-sop-error': {
            textEn: 'Domestic guests need no verification—here is your room key right away.',
            guestReplyEn:
              "Wait, no verification at all? I'll tell you my contact info just to be safe.",
            mistakeExplanationEn:
              '[Security SOP Violation] Even for domestic guests, when an ID is missing you MUST log NO_ID in the PMS and verify their phone number and home address.',
            recommendedEn:
              'As part of our security procedure, I will note this and ask to confirm your phone number and address.',
          },
          'c1-sonkeigo-mix': {
            textEn: '{guest_name}, I beg pardon, I shall honorably perform alternative verification for myself.',
            guestReplyEn: 'Er... what information should I give you?',
            mistakeExplanationEn:
              '[Reversed Subject & Stiff] Confuses who is being verified and uses overly stiff phrasing.',
            recommendedEn: 'I will log this in our system and conduct alternative verification.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'What details should I provide for alternative verification?',
        choices: {
          'c1b-keigo': {
            textEn: 'May I please confirm your phone number and home address?',
            guestReplyEn:
              'My number is 03-5555-0192 in Tokyo. Could I also get a quiet Non-Smoking room?',
          },
          'c1b-sonkeigo-mix': {
            textEn: 'I myself shall be dictated by you to inscribe my phone number.',
            guestReplyEn: 'Er... my number is 03-5555-0192, is that alright?',
            mistakeExplanationEn:
              '[Reversed Subject] Confuses the guest\'s phone number with the staff\'s. Ask clearly for the guest\'s contact details.',
            recommendedEn: 'May I please confirm your phone number and home address?',
          },
          'c1b-sop-context': {
            textEn: 'Just your name is enough; we do not need contact information.',
            guestReplyEn: 'Oh... my number is 03-5555-0192, don\'t you need to log it?',
            mistakeExplanationEn:
              '[SOP Violation] Alternative verification requires recording the guest\'s phone number and residential address.',
            recommendedEn: 'May I please confirm your phone number and residential address?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'The stay is already pre-paid. Could you please find me a quiet room?',
        pmsPromptHintEn:
          'In PMS: (1) Report "Missing ID / NO_ID" in ID Verification as an SOP note, (2) Assign a clean Quiet Non-Smoking Single room in Room Rack.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for verification completion and quiet room preparation...)',
        choices: {
          'c3-keigo': {
            textEn: 'Verification is complete. We have prepared a quiet room for you.',
            guestReplyEn: 'Oh, that is very reassuring!',
          },
          'c3-sop-context': {
            textEn: 'Verification is complete, though your room bill is still unpaid.',
            guestReplyEn: 'Wait, I already prepaid online through the booking site...',
            mistakeExplanationEn:
              '[Context Verification Error] Always check the PMS payment status before telling a prepaid guest they owe money.',
            recommendedEn: 'Alternative verification is complete. Your stay is already prepaid, and your quiet room is ready.',
          },
          'c3-sonkeigo-mix': {
            textEn: 'I myself will be guided to the quiet room—have a good rest.',
            guestReplyEn: 'Eh...? May I take my room key now?',
            mistakeExplanationEn:
              '[Reversed Subject] Staff prepare the room for the guest ("We have prepared a quiet room for you"), rather than guiding themselves.',
            recommendedEn: 'We have prepared a quiet room for you.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'May I receive my room key now?',
        choices: {
          'c3b-keigo': {
            textEn: 'Here is your room key. Please have a very restful stay.',
            guestReplyEn: 'Thank you so much for being so warm and accommodating!',
          },
          'c3b-baito': {
            textEn: "Here's your key card thing! Just chill out tonight, okay?",
            guestReplyEn: 'Okay... thank you for the key.',
            mistakeExplanationEn:
              '[Too Casual] "Key card thing" and "just chill out" are inappropriate for hotel check-in.',
            recommendedEn: 'Here is your room key. Please have a restful evening.',
          },
          'c3b-direction': {
            textEn: 'I will take custody of your room key. Have a good rest.',
            guestReplyEn: 'Eh... I\'m the one keeping the key, right? Thank you.',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the room key over to the guest rather than saying you will take it.',
            recommendedEn: 'Here is your room key. Please enjoy a restful evening.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'May I confirm your phone number and home address for verification?',
        contextEn: 'Alternative verification procedure when a guest forgot their ID',
      },
      {
        phraseEn: 'We have prepared a quiet room away from the elevator for you.',
        contextEn: 'Explaining a quiet room assignment to the guest',
      },
    ],
  },

  'scn-complaint-ac': {
    titleEn: 'Complaint Handling (Broken Room A/C)',
    memoSummaryEn:
      'Room 401 guest reports broken A/C and requests another Non-Smoking Single. Apologize sincerely, move the guest to a clean Non-Smoking Single in Room Rack, and mark Room 401 as Maintenance.',
    docNotesEn: 'In-House Guest Room 401 (Single Non-Smoking) · Broken A/C',
    resNotesEn: ['Currently staying in Room 401 (Single Non-Smoking)'],
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me! I'm {guest_name} in Room 401. The air conditioner isn't working at all and it's sweltering! Can you move me to another Non-Smoking Single?",
        choices: {
          'c1-keigo': {
            textEn: 'We sincerely apologize for the discomfort and inconvenience, {guest_name}.',
            guestReplyEn: 'I see... can you move me to another room?',
          },
          'c1-sop-skip-apology': {
            textEn: 'Understood. I will assign you to another Non-Smoking Single room.',
            guestReplyEn: "Wait—you're not even going to apologize? Please hurry up.",
            mistakeExplanationEn:
              '[Complaint SOP Violation] Even when grammatically polite, processing a move without apologizing first makes an upset guest feel ignored!',
            recommendedEn: 'We sincerely apologize for the discomfort.',
          },
          'c1-sonkeigo-mix': {
            textEn: 'My deepest apologies. I shall respectfully accept your command over my chamber.',
            guestReplyEn: 'Yes... so is there another room available?',
            mistakeExplanationEn:
              '[Stiff & Confusing Phrasing] Overly convoluted phrasing makes it unclear who is arranging the replacement room.',
            recommendedEn: 'We sincerely apologize for the discomfort and inconvenience.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Can you move me to another Non-Smoking Single right away?',
        choices: {
          'c1b-keigo': {
            textEn: 'We will arrange an equivalent Non-Smoking Single move right away.',
            guestReplyEn: 'Alright. Please get the new room ready as soon as possible.',
          },
          'c1b-sop-error': {
            textEn: 'Would you mind moving into a Smoking Single room instead?',
            guestReplyEn: 'No, I booked Non-Smoking! Please prepare a Non-Smoking room.',
            mistakeExplanationEn:
              '[Preference SOP Violation] Never move a Non-Smoking guest into a Smoking room when equivalent Non-Smoking rooms exist.',
            recommendedEn: 'We will arrange an equivalent Non-Smoking Single room right away.',
          },
          'c1b-baito': {
            textEn: 'Let me swap you to another Non-Smoking one real quick, hang on.',
            guestReplyEn: 'Yes, please hurry a bit.',
            mistakeExplanationEn:
              '[Too Casual] Phrasing like "swap you" and "hang on" sounds dismissive during a complaint.',
            recommendedEn: 'We will arrange to move you to an equivalent Non-Smoking Single right away.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Please prepare the new room and schedule maintenance for Room 401.',
        pmsPromptHintEn:
          'In PMS (Room Rack): (1) Move the guest to another clean Non-Smoking Single room (Change Room), (2) Mark Room 401 as Out of Order / Maintenance so it is not sold again!',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the new room key and closing apology...)',
        choices: {
          'c3-keigo': {
            textEn: 'Once again, we truly apologize. Here is your new room key.',
            guestReplyEn: 'Thank you. Will Room 401 be inspected properly?',
          },
          'c3-sop-context': {
            textEn: 'Thank you for waiting. We are processing your check-out now.',
            guestReplyEn: 'No, I asked for a room change... I\'m still staying here!',
            mistakeExplanationEn:
              '[Context Error] Match your response to the room-change key handover, not a check-out procedure.',
            recommendedEn: 'Once again, I sincerely apologize. Here is the key to your new room.',
          },
          'c3-direction': {
            textEn: 'I apologize this time. I will accept your new room key.',
            guestReplyEn: 'Huh? You are giving the key to me, right? Check Room 401 too.',
            mistakeExplanationEn:
              '[Reversed Direction] When handing over a replacement room key, say you are giving it, not accepting it.',
            recommendedEn: 'Once again, I sincerely apologize. Here is the key to your new room.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'Please make sure the A/C in Room 401 gets fixed properly.',
        choices: {
          'c3b-keigo': {
            textEn: 'Room 401 will be inspected immediately. Please rest comfortably.',
            guestReplyEn: 'Thank you for handling this so quickly and courteously.',
          },
          'c3b-sonkeigo-mix': {
            textEn: 'I myself shall honorably undergo inspection of Room 401 for you.',
            guestReplyEn: 'Huh? Just make sure the new room is cool.',
            mistakeExplanationEn:
              '[Wrong Meaning] "Undergo inspection" means the staff member is being inspected rather than Room 401.',
            recommendedEn: 'We will inspect Room 401 right away, so please rest comfortably.',
          },
          'c3b-baito': {
            textEn: "We'll check 401 later, and this A/C's totally fine.",
            guestReplyEn: 'Alright... as long as the A/C works, thanks.',
            mistakeExplanationEn:
              '[Too Informal] "Totally fine" and casual phrasing undercut the seriousness of maintenance follow-through.',
            recommendedEn: 'Room 401 will be inspected immediately, so please rest comfortably.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'We sincerely apologize for the inconvenience.',
        contextEn: 'Offering a sincere apology when receiving a facility complaint',
      },
      {
        phraseEn: 'We will arrange another room for you immediately.',
        contextEn: 'Promptly offering a room-change solution',
      },
    ],
  },

  'scn-checkout-extras': {
    titleEn: 'Check-Out & Extra Room Charges',
    memoSummaryEn:
      'Room 404 check-out with Pre-paid room and extra charges (Breakfast ¥1,500 + Minibar ¥600 = ¥2,100). Process Cash ¥5,000 (¥2,900 change) and issue a receipt in Cashier & Receipt.',
    docNotesEn: 'Check-Out Room 404 · Room Pre-paid, Breakfast & Minibar extras due',
    resNotesEn: ['Room Pre-paid · Extra charges: ¥2,100'],
    extrasEn: ['Breakfast', 'Room Minibar'],
    steps: {
      'step-1': {
        guestLineEn:
          "Good morning. I'm {guest_name} from Room 404, and I'd like to check out.",
        choices: {
          'c1-keigo': {
            textEn: 'Good morning, {guest_name}. How was your stay with us?',
            guestReplyEn:
              'It was very comfortable. I had breakfast and used the minibar this morning.',
          },
          'c1-sop-prepaid': {
            textEn: 'Since your room is pre-paid, you may leave right away.',
            guestReplyEn: "Wait, I haven't paid for this morning's breakfast and minibar yet...",
            mistakeExplanationEn:
              '[Cashier SOP Violation] Even when a room is pre-paid, the guest has incidental charges (Breakfast & Minibar ¥2,100) in the PMS! Always check the folio before releasing the guest.',
            recommendedEn:
              'Allow me to check your incidental charges; please wait one moment.',
          },
          'c1-time-baito': {
            textEn: 'Good morning. Was it a check-out earlier?',
            guestReplyEn: 'Yes... I also had breakfast and used the minibar.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when confirming a check-out happening right now.',
            recommendedEn: 'Good morning, {guest_name}. I will receive your key and check any extra charges.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Should I return my room key to you now?',
        choices: {
          'c1b-keigo': {
            textEn: 'May I take your key while I check your incidental charges?',
            guestReplyEn: 'Yes, here it is. Please check my extra charges.',
          },
          'c1b-sonkeigo-mix': {
            textEn: 'I shall presently be honored by taking my own room key.',
            guestReplyEn: 'Excuse me? Anyway, here is my room key.',
            mistakeExplanationEn:
              '[Reversed Subject] Staff receive the guest\'s room key ("May I take your room key?"), not their own.',
            recommendedEn: 'May I please receive your room key?',
          },
          'c1b-sop-context': {
            textEn: 'You are welcome to take your room key home as a souvenir.',
            guestReplyEn: 'Wait, aren\'t I supposed to return the key? I\'ll leave it here anyway.',
            mistakeExplanationEn:
              '[Check-Out SOP Violation] Always collect the room key upon check-out for hotel security.',
            recommendedEn: 'May I please collect your room key and check if you used the minibar?',
          },
        },
      },
      'step-calc': {
        guestLineEn: 'So what is the itemized total for my extra charges?',
        choices: {
          'c2-calc-keigo': {
            textEn: 'Breakfast is ¥1,500 and the minibar is ¥600, totaling ¥2,100.',
            guestReplyEn: 'Understood. So ¥2,100 in total.',
          },
          'c2-calc-math': {
            textEn: 'Breakfast is ¥1,500 and minibar is ¥600, totaling ¥2,500.',
            guestReplyEn: "Wait—¥1,500 plus ¥600 is ¥2,100, isn't it?",
            mistakeExplanationEn:
              '[Billing Calculation Error] ¥1,500 + ¥600 = ¥2,100, not ¥2,500! Always add itemized charges carefully before stating the total.',
            recommendedEn: 'Breakfast is ¥1,500 and the minibar is ¥600, totaling ¥2,100.',
          },
          'c2-calc-baito': {
            textEn: 'So the breakfast and minibar part adds up to ¥2,100, okay?',
            guestReplyEn: 'Yes... ¥2,100 right?',
            mistakeExplanationEn:
              '[Casual Cashier Tone] Saying "part adds up to" and closing with "okay?" sounds unprofessional.',
            recommendedEn: 'Your extra charges total ¥2,100.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'Do I need to pay for the room rate again too?',
        choices: {
          'c2b-keigo': {
            textEn: 'Your room is pre-paid. How would you like to pay extras?',
            guestReplyEn: "That's a relief. Here is ¥5,000 in cash, please.",
          },
          'c2b-sop': {
            textEn: 'Yes, please settle the room rate again together with extras.',
            guestReplyEn: 'Wait, I already paid for the room! Only ¥5,000 cash for the extras.',
            mistakeExplanationEn:
              '[Cashier SOP Violation] Never double-charge a pre-paid room; only settle the ¥2,100 incidental charges.',
            recommendedEn: 'Your room is pre-paid, so only the incidental charges apply.',
          },
          'c2b-baito': {
            textEn: "Room's done. How's paying for the extras gonna work for you?",
            guestReplyEn: 'Here is ¥5,000 in cash for the extras.',
            mistakeExplanationEn:
              '[Too Casual] Phrasing like "Room\'s done" and "gonna work" lacks front-desk professionalism.',
            recommendedEn: 'Your room is already settled. How would you like to pay today?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Here is ¥5,000 in cash. Please let me have my change and receipt.',
        pmsPromptHintEn:
          'In PMS (Cashier & Receipt): Check the ¥2,100 extra bill, process Cash ¥5,000 with exact ¥2,900 change, and issue a receipt to complete check-out.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the change and check-out receipt...)',
        choices: {
          'c3-keigo': {
            textEn: 'Here are your ¥2,900 change and receipt.',
            guestReplyEn: 'I have checked them. Is my check-out complete now?',
          },
          'c3-direction': {
            textEn: 'I will take ¥2,900 in change and your receipt from you.',
            guestReplyEn: 'Wait, the change is for me, right? Anyway, goodbye.',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the ¥2,900 change and receipt to the guest instead of saying you take them.',
            recommendedEn: 'Here is your ¥2,900 change and receipt. Thank you for staying with us.',
          },
          'c3-baito': {
            textEn: "Here's ¥2,900 back and the receipt thing!",
            guestReplyEn: 'Okay, I checked the change. Goodbye then.',
            mistakeExplanationEn:
              '[Too Casual] Saying "receipt thing" sounds rushed and unprofessional at check-out.',
            recommendedEn: 'Here are your ¥2,900 change and receipt.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'Check-out is all finished now, right? Have a good day.',
        choices: {
          'c3b-keigo': {
            textEn: 'Have a safe trip, and we hope to welcome you back.',
            guestReplyEn:
              'Thank you very much! I had a wonderful stay and will gladly come back.',
          },
          'c3b-baito': {
            textEn: 'Thanks for shopping with us—see ya next time!',
            guestReplyEn: 'Shopping with us...? Well, thanks for everything anyway.',
            mistakeExplanationEn:
              '[Hospitality Terminology Error] Saying "Thanks for shopping with us" and "see ya" belongs in a retail shop, not a hotel!',
            recommendedEn: 'Have a safe journey, and we hope to welcome you again.',
          },
          'c3b-sonkeigo-mix': {
            textEn: 'We humbly order you to visit us again soon.',
            guestReplyEn: 'Order me...? Well, goodbye then.',
            mistakeExplanationEn:
              '[Wrong Word Choice] "Order you" sounds like commanding the guest. Use "We look forward to welcoming you again."',
            recommendedEn: 'We look forward to welcoming you again.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'How was your stay with us?',
        contextEn: 'Greeting and asking about the guest\'s stay at check-out',
      },
      {
        phraseEn: 'Thank you for staying with us; we look forward to welcoming you back.',
        contextEn: 'Standard professional hotel farewell (never retail phrasing)',
      },
    ],
  },

  'scn-noise-complaint': {
    titleEn: 'Late-Night Noise Complaint (Hallway Noise)',
    memoSummaryEn:
      'Room 302 (Smoking Single) guest complains about hallway noise. Move the guest to a quiet Smoking Single (Room 202) and mark Room 302 as Maintenance in Room Rack.',
    docNotesEn: 'In-House Guest Room 302 (Single Smoking) · Noise Complaint',
    resNotesEn: ['Room 302 (Single Smoking) · Late-night noise complaint'],
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me! I'm {guest_name} in Room 302. People in the hallway are so loud I can't sleep! Could you move me to a quieter Smoking Single room?",
        choices: {
          'c1-keigo': {
            textEn: 'We sincerely apologize for the late-night disturbance, {guest_name}.',
            guestReplyEn: 'Thank you. Can I move to another room?',
          },
          'c1-sop-preference': {
            textEn: 'We apologize. I will move you to a quiet Non-Smoking Single.',
            guestReplyEn: 'Wait, I specifically booked a Smoking Single room! Please check again.',
            mistakeExplanationEn:
              '[Guest Preference SOP Violation] The guest booked a Smoking room, not Non-Smoking! Never change a guest\'s smoking preference without consent.',
            recommendedEn: 'We will arrange to check quiet Smoking Single rooms right away.',
          },
          'c1-sonkeigo-mix': {
            textEn: 'Deepest apologies that you condescendingly listened to my loud guests.',
            guestReplyEn: 'Yes... so do you have a quiet room available?',
            mistakeExplanationEn:
              '[Incorrect Word Choice] "Condescendingly" and "my loud guests" sound awkward. Acknowledge the disturbance politely.',
            recommendedEn: 'We sincerely apologize for the late-night disturbance.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Can you move me to a quiet Smoking Single room right now?',
        choices: {
          'c1b-keigo': {
            textEn: 'I will check right away and arrange a quiet Smoking Single.',
            guestReplyEn: 'Thank you, please. I really need a quiet room tonight.',
          },
          'c1b-sop-error': {
            textEn: 'Unfortunately we cannot change rooms tonight—please bear with it.',
            guestReplyEn: "Wait, I can't sleep at all and you won't even check?",
            mistakeExplanationEn:
              '[Complaint SOP Violation] A quiet Smoking Single (Room 202) is available in the PMS! Always check Room Rack before refusing a guest.',
            recommendedEn: 'I will arrange a move to a quiet Smoking Single right away.',
          },
          'c1b-baito': {
            textEn: 'Sure, moving you to the Smoking side—hang on a sec.',
            guestReplyEn: 'Yes, please hurry if possible.',
            mistakeExplanationEn:
              '[Too Casual] "Hang on a sec" sounds dismissive during a late-night noise complaint.',
            recommendedEn: 'I will arrange a move to a quiet Smoking Single room right away.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Please also schedule an insulation and noise check for Room 302.',
        pmsPromptHintEn:
          'In PMS (Room Rack): Move guest to an available quiet Smoking Single room (Room 202 is Clean & Quiet Smoking Single), then mark Room 302 as Maintenance.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the key to the new quiet room...)',
        choices: {
          'c3-keigo': {
            textEn: 'I apologize for the trouble moving rooms. Here is your new key.',
            guestReplyEn: "I got it. You'll also inspect Room 302, right?",
          },
          'c3-baito': {
            textEn: "Thanks for moving over! Here's your new key card.",
            guestReplyEn: 'Yeah... please inspect Room 302 too.',
            mistakeExplanationEn:
              '[Reversed Etiquette] Staff should apologize for inconveniencing the guest with a room move rather than thanking the guest.',
            recommendedEn: 'I apologize for the inconvenience of moving rooms. Here is your new key.',
          },
          'c3-direction': {
            textEn: 'Sorry for the trouble. I will receive your new room key.',
            guestReplyEn: 'Wait, the new key is for me, right?',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the replacement key to the guest instead of saying you receive it.',
            recommendedEn: 'Sorry for the inconvenience. Here is the key to your quiet new room.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'Hopefully I can finally get some quiet sleep tonight.',
        choices: {
          'c3b-keigo': {
            textEn: 'Room 302 will be inspected. Please have a restful sleep tonight.',
            guestReplyEn: 'What a relief to move somewhere quiet. Thank you, and good night.',
          },
          'c3b-baito': {
            textEn: "We'll check 302! Hope you crash hard tonight.",
            guestReplyEn: 'Yeah... good night.',
            mistakeExplanationEn:
              '[Too Casual] Slang like "crash hard" does not fit professional hotel service.',
            recommendedEn: 'Room 302 will be inspected. Please enjoy a peaceful sleep.',
          },
          'c3b-sonkeigo-mix': {
            textEn: 'Tonight I myself shall fall asleep deeply in your place.',
            guestReplyEn: 'Alright... good night.',
            mistakeExplanationEn:
              '[Reversed Subject] Wish the guest a good night\'s sleep ("Please enjoy a restful sleep"), rather than talking about staff sleeping.',
            recommendedEn: 'Please rest comfortably tonight.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'We sincerely apologize for the late-night disturbance.',
        contextEn: 'Responding empathetically to a late-night noise complaint',
      },
      {
        phraseEn: 'I apologize for the trouble of moving rooms; please rest well.',
        contextEn: 'Politely closing a room-change service',
      },
    ],
  },

  'scn-lost-key': {
    titleEn: 'Lost Room Key (Key Reissue)',
    memoSummaryEn:
      'Room 204 guest lost their room key. Verify ID first for security, then click Reissue Key in Room Rack.',
    docNotesEn: 'In-House Guest Room 204 · Lost Room Key',
    resNotesEn: ['Staying in Room 204 · Reported lost key'],
    steps: {
      'step-1': {
        guestLineEn:
          'Excuse me, I seem to have lost my room key... Can I get a replacement issued?',
        choices: {
          'lk-keigo': {
            textEn:
              'I am sorry to hear that. May I kindly ask your name first?',
            guestReplyEn:
              "I'm {guest_name}, staying in Room 204.",
          },
          'lk-sop-context': {
            textEn: 'We can reissue a room key using only your room number.',
            guestReplyEn: 'Umm, I\'m {guest_name} in Room 204. Don\'t you need verification?',
            mistakeExplanationEn:
              '[Security SOP Violation] Never reissue a key using only a room number; always verify the guest\'s name and ID.',
            recommendedEn: 'I can reissue your key. First, may I confirm your name and room number?',
          },
          'lk-sonkeigo-mix': {
            textEn:
              'Sorry to worry you. I myself will politely tell you your name.',
            guestReplyEn:
              'My name is {guest_name}. My room is 204.',
            mistakeExplanationEn:
              '[Reversed Subject] Staff ask the guest for their name ("May I ask your name?"), not announce it themselves.',
            recommendedEn:
              'May I please ask your name?',
          },
        },
      },
      'step-open-2': {
        guestLineEn:
          "I'm {guest_name} in Room 204. Can I get a new key right away?",
        choices: {
          'lk1b-keigo': {
            textEn:
              'For your security, may I please verify your photo ID first?',
            guestReplyEn:
              "Oh, of course. Here is my driver's license. Thank you.",
          },
          'lk1b-sop-nocheck': {
            textEn:
              'No ID check needed—I will hand you a new key right away.',
            guestReplyEn:
              "Wait, you don't need to check my ID? Here is my license just in case.",
            mistakeExplanationEn:
              '[Hotel Security SOP Violation] Reissuing a room key without verifying a photo ID poses a serious guest security risk!',
            recommendedEn:
              'For your security, may I please check your photo ID first?',
          },
          'lk1b-sonkeigo': {
            textEn:
              'I myself am politely observed by your photo ID—one moment.',
            guestReplyEn:
              'Umm... here is my license, please check it.',
            mistakeExplanationEn:
              '[Reversed Subject] Staff verify the guest\'s ID ("Allow me to check your photo ID").',
            recommendedEn:
              'For security, allow me to check your photo ID.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          "I'm in Room 204. Sorry for the trouble, thank you for helping.",
        pmsPromptHintEn:
          'Open PMS: Verify ID in ID Verification, then select Room 204 in Room Rack and click Reissue Key.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for ID return and new room key card handover...)',
        choices: {
          'lk3-keigo': {
            textEn:
              'Thank you for waiting. Here are your photo ID and new key card.',
            guestReplyEn:
              'Thank you! What happens to the old key card?',
          },
          'lk3-baito': {
            textEn:
              "Here's that new key part—go ahead and grab it!",
            guestReplyEn: 'Oh okay... what happens to the old key?',
            mistakeExplanationEn:
              '[Too Casual] "Here\'s that new key part" lacks polish for front-desk service.',
            recommendedEn:
              'Here is your new room key.',
          },
          'lk3-direction': {
            textEn: 'I will receive the new key and your photo ID from you.',
            guestReplyEn: 'Um... I\'m taking the key, right? What about the old one?',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the new key and return the photo ID to the guest rather than receiving them.',
            recommendedEn: 'Here is your new room key and your photo ID. The old key is deactivated.',
          },
        },
      },
      'step-close-2': {
        guestLineEn:
          'What should I do if I happen to find the old key later?',
        choices: {
          'lk3b-keigo': {
            textEn:
              'Your old key is deactivated. Please return it here if found.',
            guestReplyEn:
              'What a relief! If it turns up, I will bring it right back. Thank you!',
          },
          'lk3b-sop': {
            textEn:
              'The old key still works, so just throw it away yourself.',
            guestReplyEn:
              "Wait, it isn't deactivated? That sounds a bit unsafe...",
            mistakeExplanationEn:
              '[Security SOP Violation] Always confirm the old key is deactivated and ask the guest to return it if found.',
            recommendedEn:
              'Your old key has been deactivated; please return it to the front desk if found.',
          },
          'lk3b-time-baito': {
            textEn: 'The old key won\'t work, so was it okay if you brought it back earlier?',
            guestReplyEn: 'Oh, okay... I will bring it if I find it.',
            mistakeExplanationEn:
              '[Tense & Clarity] Give a clear, present-tense request to return the deactivated key if found.',
            recommendedEn: 'The old key is deactivated. Please return it to the front desk if found.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'For your security, may I please verify your photo ID?',
        contextEn: 'Identity verification SOP before reissuing a lost room key',
      },
    ],
  },

  'scn-late-checkout': {
    titleEn: 'Late Check-Out Request (+Hourly Fee)',
    memoSummaryEn:
      'Room 504 guest requests Late Check-out until 14:00 (2 hrs × ¥1,500 = ¥3,000). Process Card payment & issue receipt in Cashier.',
    docNotesEn: 'Staying Room 504 · Late Check-Out until 14:00 requested',
    resNotesEn: ['Room 504 · Late Check-Out extended until 14:00'],
    extrasEn: ['Late Check-Out Fee (2 hrs × ¥1,500)'],
    steps: {
      'step-1': {
        guestLineEn:
          "Good morning. Would it be possible to extend today's check-out until 14:00?",
        choices: {
          'lc-keigo': {
            textEn:
              'Good morning. Extending your check-out until 14:00 is certainly possible.',
            guestReplyEn:
              'Oh, great. What is needed for the procedure?',
          },
          'lc-time-baito': {
            textEn: 'Good morning. We can extend until 14:00, was that okay earlier?',
            guestReplyEn: 'Oh, okay. What do I need to show you?',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when confirming a late check-out request.',
            recommendedEn: 'Certainly. May I check your room number and guest name?',
          },
          'lc-sonkeigo': {
            textEn:
              'Good morning. I myself am respectfully examined by your extension.',
            guestReplyEn: 'Um... I would like to arrange the extension.',
            mistakeExplanationEn:
              '[Reversed Subject] Staff check the reservation ("Let me check your reservation"), rather than being examined.',
            recommendedEn:
              'Allow me to check your room details now.',
          },
        },
      },
      'step-open-2': {
        guestLineEn:
          "I'm {guest_name} in Room 504. Should I show you my photo ID?",
        choices: {
          'lc1b-keigo': {
            textEn:
              'Yes, to confirm your registration, may I check your photo ID?',
            guestReplyEn:
              "Here is my driver's license. How much will the extra charge be?",
          },
          'lc1b-sop': {
            textEn:
              'No, your room number is enough—ID verification is not needed.',
            guestReplyEn:
              "Wait, no ID check needed? Here is my license just in case.",
            mistakeExplanationEn:
              '[Verification SOP Violation] Modifying a room check-out record still requires photo ID verification.',
            recommendedEn:
              'Please show your photo ID for verification.',
          },
          'lc1b-direction': {
            textEn: 'Certainly. I myself shall present your driver\'s license.',
            guestReplyEn: 'Oh, you mean my license, right? Here it is.',
            mistakeExplanationEn:
              '[Reversed Subject] The guest presents their driver\'s license; staff politely request to inspect it.',
            recommendedEn: 'May I please verify your photo ID for our records?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'If I extend by two hours past normal check-out, how much is the total fee?',
        choices: {
          'lcc-keigo': {
            textEn:
              'At ¥1,500 per hour, extending for two hours totals ¥3,000.',
            guestReplyEn:
              '¥3,000, understood.',
          },
          'lcc-wrong-math': {
            textEn:
              'Since it is ¥1,500 per hour, until 14:00 is just ¥1,500 total.',
            guestReplyEn:
              "Wait—from 12:00 to 14:00 is two hours, so isn't it ¥3,000?",
            mistakeExplanationEn:
              '[Fee Calculation Error] 12:00 to 14:00 is two full hours (2 × ¥1,500 = ¥3,000), not ¥1,500!',
            recommendedEn:
              'Since it is two hours, the total fee is ¥3,000.',
          },
          'lcc-baito': {
            textEn:
              'That two-hour extension part comes out to ¥3,000—sound good?',
            guestReplyEn: "Oh, ¥3,000 then.",
            mistakeExplanationEn:
              '[Too Casual] "Extension part" and "sound good?" lack polish when confirming a charge.',
            recommendedEn:
              'The two-hour extension comes to ¥3,000.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn:
          '¥3,000, got it. Should I settle the payment right here now?',
        choices: {
          'lcc2-keigo': {
            textEn:
              'Yes, I can settle it now. Would paying by card be convenient?',
            guestReplyEn:
              'Yes, please charge this credit card.',
          },
          'lcc2-baito': {
            textEn:
              'Yeah, cool if we just run your card part right now?',
            guestReplyEn: 'Um... please process this credit card.',
            mistakeExplanationEn:
              '[Too Casual] Avoid "cool if we" and "card part" at the cashier desk.',
            recommendedEn:
              'Would settling by credit card be convenient?',
          },
          'lcc2-sonkeigo': {
            textEn:
              'Yes, I myself will respectfully pay with your credit card.',
            guestReplyEn:
              "I'm the one paying, right? Here is my card.",
            mistakeExplanationEn:
              '[Reversed Subject] The guest is paying; ask "Would paying by credit card be convenient?"',
            recommendedEn:
              'Would paying by credit card be convenient?',
          },
        },
      },
      'step-2': {
        guestLineEn: 'Please process the payment with this credit card.',
        pmsPromptHintEn:
          'Open PMS: Verify guest ID in ID Verification, then process ¥3,000 Card payment & issue receipt in Cashier & Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the receipt and extension confirmation...)',
        choices: {
          'lc3-keigo': {
            textEn:
              'Here is your receipt. Please enjoy your extended stay until 14:00.',
            guestReplyEn:
              "Thank you! I'll get some more work done in my room until 14:00.",
          },
          'lc3-baito': {
            textEn:
              "Here's your receipt part! Feel free to hang out till 14:00.",
            guestReplyEn: 'Oh, okay... excuse me.',
            mistakeExplanationEn:
              '[Too Casual] "Receipt part" and "hang out" are too informal for a business hotel.',
            recommendedEn:
              'Here is your receipt. Please enjoy your extended stay until 14:00.',
          },
          'lc3-sonkeigo': {
            textEn:
              'I accept your 14:00 extension and shall now rest comfortably.',
            guestReplyEn: "Right... thank you, I'll head back to my room.",
            mistakeExplanationEn:
              '[Reversed Subject] Wish the guest a pleasant stay, rather than staff going off to rest.',
            recommendedEn:
              'Please enjoy your remaining time in comfort.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Late check-out can be arranged at ¥1,500 per hour.',
        contextEn: 'Politely explaining the hourly late check-out rate',
      },
    ],
  },

  'scn-company-receipt': {
    titleEn: 'Check-Out & Corporate Receipt Request',
    memoSummaryEn:
      'Room 403 Check-out (Breakfast + Minibar ¥2,400). Guest requests a company receipt addressed to: "Sakura Shoji Co., Ltd.".',
    docNotesEn: 'Check-Out Room 403 · Corporate Receipt Addressee',
    resNotesEn: ['Room 403 · Corporate receipt requested'],
    extrasEn: ['Breakfast', 'Minibar'],
    steps: {
      'step-1': {
        guestLineEn:
          "I'd like to check out. Could you issue the receipt in my company's name?",
        choices: {
          'cr-keigo': {
            textEn:
              'Certainly. We can gladly issue a receipt under your company name.',
            guestReplyEn:
              "That helps a lot. I'm {guest_name} from Room 403.",
          },
          'cr-sop-nosettle': {
            textEn:
              'Certainly. I will hand you a blank receipt right away.',
            guestReplyEn:
              "Wait, the hotel can't write the company name directly on it?",
            mistakeExplanationEn:
              '[Accounting SOP Violation] Never hand out a blank receipt before payment is settled or without filling in the payee directly.',
            recommendedEn:
              'I will confirm your company name and issue the receipt right after payment.',
          },
          'cr-time-baito': {
            textEn: 'Sure, the receipt becomes a company name—was that okay earlier?',
            guestReplyEn: 'Yes, I am staying in Room 403.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when accepting a receipt request.',
            recommendedEn: 'Certainly, we can issue a company receipt. May I confirm your room number?',
          },
        },
      },
      'step-open-2': {
        guestLineEn:
          'Should I tell you the company name now?',
        choices: {
          'cr1b-keigo': {
            textEn:
              'Yes, may I have the company name while checking extra charges?',
            guestReplyEn:
              'Please make it "Sakura Shoji Co., Ltd." How much are the extras?',
          },
          'cr1b-sop-context': {
            textEn: 'I will leave the payee line blank so you can fill it in yourself.',
            guestReplyEn: 'Um, could you please print \'Sakura Shoji Co., Ltd.\' on it?',
            mistakeExplanationEn:
              '[Billing SOP Violation] Never hand out blank receipts; staff must record the full company payee name accurately.',
            recommendedEn: 'May I confirm the exact company name for the receipt?',
          },
          'cr1b-sonkeigo': {
            textEn:
              'Yes, I myself will politely declare your company name.',
            guestReplyEn:
              '"Sakura Shoji Co., Ltd." How much are the extras?',
            mistakeExplanationEn:
              '[Reversed Subject] The guest states the company name; staff ask for it politely.',
            recommendedEn:
              'May I ask the company name for the receipt?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'I used breakfast and the minibar during my stay—what is the total balance?',
        choices: {
          'crc-keigo': {
            textEn:
              'Breakfast is ¥1,600 and minibar ¥800, bringing your total to ¥2,400.',
            guestReplyEn:
              '¥2,400, got it. Can that company name go on the receipt?',
          },
          'crc-wrong-math': {
            textEn:
              'I will settle ¥1,600 only for the breakfast portion.',
            guestReplyEn:
              "Wait, doesn't adding the ¥800 minibar make the total ¥2,400?",
            mistakeExplanationEn:
              '[Billing Calculation Error] You omitted the ¥800 minibar charge! The actual total is ¥1,600 + ¥800 = ¥2,400.',
            recommendedEn:
              'Breakfast is ¥1,600 and minibar is ¥800, making the total ¥2,400.',
          },
          'crc-baito': {
            textEn:
              'Your extra stuff comes to ¥2,400—does that work?',
            guestReplyEn: 'Yes... ¥2,400, right?',
            mistakeExplanationEn:
              '[Too Casual] "Extra stuff" lacks precision at the cashier desk; always itemize charges clearly.',
            recommendedEn:
              'Combined, breakfast and minibar charges come to ¥2,400.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn:
          'Can I pay by credit card with "Sakura Shoji Co., Ltd." on the receipt?',
        choices: {
          'crc2-keigo': {
            textEn:
              'Certainly. I will process your card for Sakura Shoji Co., Ltd.',
            guestReplyEn:
              'Thank you. Please charge this credit card.',
          },
          'crc2-sop': {
            textEn:
              'Corporate receipts are strictly cash-only—credit cards are not accepted.',
            guestReplyEn:
              'Wait, I always expense card payments on business trips—please check again.',
            mistakeExplanationEn:
              '[Cashier Procedure Error] Credit card payments can still receive an official receipt under a corporate payee name.',
            recommendedEn:
              'Yes, corporate receipts can also be issued for credit card payments.',
          },
          'crc2-baito': {
            textEn:
              'Yep, payee part gets that name and goes on your card!',
            guestReplyEn: 'Yes... please charge my card.',
            mistakeExplanationEn:
              '[Too Casual] "Payee part" and "Yep" sound like a casual retail counter.',
            recommendedEn:
              'Certainly. I will process your card with that payee name.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'The name is "Sakura Shoji Co., Ltd.", and please process the payment by card.',
        pmsPromptHintEn:
          'In PMS Cashier & Receipt: Process ¥2,400 Card payment, enter "Sakura Shoji Co., Ltd." as the Receipt Payee Name, then click Issue Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the front desk staff to hand over the corporate receipt...)',
        choices: {
          'cr3-keigo': {
            textEn:
              'Here is your receipt for Sakura Shoji Co., Ltd. Thank you.',
            guestReplyEn:
              "Perfect, thank you so much! I'll stay here again on my next business trip.",
          },
          'cr3-baito': {
            textEn:
              "Here's that receipt part. Catch you next time, okay?",
            guestReplyEn: 'Oh, yeah... thanks for your help.',
            mistakeExplanationEn:
              '[Too Casual] "Catch you next time" is inappropriate when seeing off a corporate guest.',
            recommendedEn:
              'Here is your receipt. We look forward to welcoming you again.',
          },
          'cr3-sonkeigo': {
            textEn:
              'Receipt handed over. I come waiting for your return visit.',
            guestReplyEn: 'Uh... yes, thank you.',
            mistakeExplanationEn:
              '[Broken Phrasing] "I come waiting" sounds unnatural. Use polished hotel farewell phrasing.',
            recommendedEn:
              'We look forward to welcoming you back on your next visit.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'What name should we put on the receipt?',
        contextEn: 'Asking for the corporate payee name for a business receipt',
      },
    ],
  },

  'scn-smoke-smell': {
    titleEn: 'Smoke Odor Complaint in Non-Smoking Room',
    memoSummaryEn:
      'Room 602 (Non-Smoking Single) smells like cigarette smoke. Move guest to another clean Non-Smoking Single (301/501/601) and mark 602 Maintenance.',
    docNotesEn: 'In-House Room 602 · Smoke smell in Non-Smoking room',
    resNotesEn: ['Staying in Room 602 (Single Non-Smoking)'],
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me, I'm in Room 602. I booked Non-Smoking, yet it smells of cigarette smoke...",
        choices: {
          'sm-keigo': {
            textEn:
              'We sincerely apologize for the unpleasant odor in your room.',
            guestReplyEn:
              'Can I move to a different Non-Smoking room?',
          },
          'sm-sop-blame': {
            textEn:
              'The previous guest probably smoked—may I lend you deodorizer spray?',
            guestReplyEn:
              "I don't want a spray, I want to move to a different room...",
            mistakeExplanationEn:
              '[Complaint SOP Violation] Blaming the previous guest and only offering spray is unacceptable! Offer a room change first.',
            recommendedEn:
              'We sincerely apologize. We will immediately arrange a clean Non-Smoking room.',
          },
          'sm-sonkeigo': {
            textEn:
              'Deepest apologies. Will you humbly inspect a new room for me?',
            guestReplyEn: 'Look... can I just be moved to a new room?',
            mistakeExplanationEn:
              '[Wrong Subject] "For me" implies the guest is helping the staff. Offer a clean room immediately.',
            recommendedEn:
              'We will prepare another Non-Smoking room for you immediately.',
          },
        },
      },
      'step-open-2': {
        guestLineEn:
          'If possible, I would like to move to a clean room right away...',
        choices: {
          'sm1b-keigo': {
            textEn:
              'I will arrange a clean Non-Smoking room and inspect Room 602.',
            guestReplyEn:
              'Thank you. Please schedule an odor check for Room 602 as well.',
          },
          'sm1b-sop': {
            textEn:
              'Unfortunately we are full today, so please stay in Room 602.',
            guestReplyEn:
              'Wait, really full? Could you check the system once more?',
            mistakeExplanationEn:
              '[Complaint SOP Violation] Clean Non-Smoking Single rooms are available in the PMS Room Rack!',
            recommendedEn:
              'I will immediately prepare another clean Non-Smoking Single room.',
          },
          'sm1b-time-baito': {
            textEn: 'Then we\'re moving you to another Non-Smoking room—was that okay earlier?',
            guestReplyEn: 'Yes, please inspect Room 602 as well.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when proposing a room change right now.',
            recommendedEn: 'We will prepare a clean Non-Smoking room and inspect Room 602.',
          },
        },
      },
      'step-2': {
        guestLineEn: 'Please schedule an odor check for Room 602 as well.',
        pmsPromptHintEn:
          'Open PMS (Room Rack): Move the guest to a clean Non-Smoking Single room and mark Room 602 as Maintenance.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the new Non-Smoking room key handover...)',
        choices: {
          'sm3-keigo': {
            textEn:
              'Thank you for waiting. Here is your clean new room key.',
            guestReplyEn:
              'Thank you. The air smells fresh.',
          },
          'sm3-baito': {
            textEn:
              "Here's that new key part! Sorry about the wait.",
            guestReplyEn: 'Oh, okay... thanks.',
            mistakeExplanationEn:
              '[Too Casual] "New key part" lacks polish for hotel service.',
            recommendedEn:
              'Here is your new room key.',
          },
          'sm3-direction': {
            textEn: 'I will take custody of your new room key.',
            guestReplyEn: 'Umm... may I take the new key?',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the new room key to the guest instead of saying you receive it.',
            recommendedEn: 'Once again, we apologize. Here is the key to your clean new room.',
          },
        },
      },
      'step-close-2': {
        guestLineEn:
          'With this, I should be able to rest well tonight.',
        choices: {
          'sm3b-keigo': {
            textEn:
              'Again, we apologize for moving you. Please rest comfortably tonight.',
            guestReplyEn:
              'Thank you for the polite care. Good night!',
          },
          'sm3b-baito': {
            textEn:
              'Good job moving rooms! Have a chill evening tonight!',
            guestReplyEn: 'Oh, okay... excuse me.',
            mistakeExplanationEn:
              '[Wrong Etiquette] Never congratulate a guest on a complaint room move; apologize for the trouble.',
            recommendedEn:
              'Again, we apologize for the inconvenience of changing rooms.',
          },
          'sm3b-sonkeigo': {
            textEn:
              'Thank you for moving. Tonight I shall rest well myself.',
            guestReplyEn: 'Wait... the staff is going to sleep?',
            mistakeExplanationEn:
              '[Reversed Subject] Wish the guest a comfortable rest, not yourself.',
            recommendedEn:
              'Please rest comfortably in your new room.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'We sincerely apologize for the oversight in our room inspection.',
        contextEn: 'Formal apology when a room condition issue is reported',
      },
    ],
  },

  'scn-double-booking': {
    titleEn: 'Double Booking / Duplicate OTA Handling',
    memoSummaryEn:
      'Double booking found in PMS (1 pre-paid, 1 OTA duplicate). Cancel the duplicate without blaming the guest, verify ID, and assign a Non-Smoking Single.',
    docNotesEn: 'Valid ID · Duplicate OTA system record',
    resNotesEn: [
      'Original Reservation (Pre-paid)',
      'Duplicate OTA system entry (Unpaid)',
    ],
    steps: {
      'step-1': {
        guestLineEn:
          "Good evening, I'm {guest_name}. I got two confirmation emails for one room, so I'm worried...",
        choices: {
          'db-keigo': {
            textEn:
              'I apologize for the worry. Let me check the duplicate immediately.',
            guestReplyEn:
              'Please do. It will end up being just one room, right?',
          },
          'db-sop-blame': {
            textEn:
              'You likely clicked twice, so let me check our cancellation fee.',
            guestReplyEn:
              "What? I only clicked once, and I shouldn't pay a fee...",
            mistakeExplanationEn:
              '[Hospitality Ethics Violation] Never accuse the guest of double-clicking or mention cancellation fees before checking the system.',
            recommendedEn:
              'I apologize for the concern. Let me check the duplicate entry right away.',
          },
          'db-sonkeigo': {
            textEn:
              'Apologies for the worry. I myself am checked by the duplicate.',
            guestReplyEn: 'Um... can the duplicate be removed?',
            mistakeExplanationEn:
              '[Reversed Subject] Staff check duplicates in the PMS ("Let me check the duplicate reservation").',
            recommendedEn:
              'Let me check the duplicate entry right away.',
          },
        },
      },
      'step-open-2': {
        guestLineEn:
          'Could you remove the duplicate reservation right away?',
        choices: {
          'db1b-keigo': {
            textEn:
              'Yes, I will consolidate it to one room. May I check ID?',
            guestReplyEn:
              "What a relief. Here is my driver's license too.",
          },
          'db1b-time-baito': {
            textEn: 'I\'ll delete the duplicate, so was your ID okay earlier too?',
            guestReplyEn: 'Yes... here is my driver\'s license.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when requesting identification right now.',
            recommendedEn: 'Certainly. May I please check your photo ID to verify the booking?',
          },
          'db1b-direction': {
            textEn: 'Certainly. I will now present your driver\'s license.',
            guestReplyEn: 'I\'m the one showing it, right? Here it is.',
            mistakeExplanationEn:
              '[Reversed Subject] Ask the guest to show their driver\'s license; staff inspect it.',
            recommendedEn: 'Certainly. May I please inspect your photo ID?',
          },
        },
      },
      'step-2': {
        guestLineEn: 'Please keep only the one pre-paid room.',
        pmsPromptHintEn:
          'In PMS: Resolve the duplicate reservation in Reservations, verify ID in ID Verification, and assign a clean Non-Smoking Single room in Room Rack.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for duplicate cancellation confirmation...)',
        choices: {
          'db3-keigo': {
            textEn:
              'The duplicate reservation is cancelled, so please rest assured.',
            guestReplyEn:
              'So I will not be charged twice, right?',
          },
          'db3-baito': {
            textEn:
              "Cancel part's all done, so you're totally good!",
            guestReplyEn: 'Oh okay... so I will not be double charged, right?',
            mistakeExplanationEn:
              '[Too Casual] "Cancel part\'s all done" sounds unprofessional when reassuring a guest about billing.',
            recommendedEn:
              'The duplicate has been cancelled.',
          },
          'db3-wording': {
            textEn: 'Please rest assured—I have booked the duplicate reservation for you.',
            guestReplyEn: 'Wait, you meant cancelled, not reserved, right?',
            mistakeExplanationEn:
              '[Wording Error] Say you cancelled the duplicate reservation, never that you booked it.',
            recommendedEn: 'The duplicate has been cancelled. You will only be billed for one room.',
          },
        },
      },
      'step-close-2': {
        guestLineEn:
          'So it is truly just one room now?',
        choices: {
          'db3b-keigo': {
            textEn:
              'Yes, only one room is confirmed. Here is your room key.',
            guestReplyEn:
              'Thank goodness I will not be charged twice! Good evening.',
          },
          'db3b-baito': {
            textEn:
              'Yep, it becomes just one room! Here becomes your key.',
            guestReplyEn: 'Oh okay... good evening.',
            mistakeExplanationEn:
              '[Too Casual] "Here becomes your key" sounds unnatural and unpolished.',
            recommendedEn:
              'Only one room is confirmed. Here is your room key.',
          },
          'db3b-sonkeigo': {
            textEn:
              'One room is confirmed. I myself shall relax comfortably inside.',
            guestReplyEn: "Um... thank you. I'll head to my room.",
            mistakeExplanationEn:
              '[Reversed Subject] Wish the guest a comfortable stay, not yourself.',
            recommendedEn:
              'Please relax and enjoy your stay in your room.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'We will resolve the duplicate entry right away, so please rest assured.',
        contextEn: 'Reassuring a guest when a double booking occurs',
      },
    ],
  },

  'scn-walkin-double-cash': {
    titleEn: 'Walk-In High-Floor Non-Smoking Double (2 Nights Cash)',
    memoSummaryEn:
      'Walk-in: Non-Smoking Double, High Floor (5F+), 2 nights. Cash tendered ¥30,000 (Total ¥29,600, Change ¥400).',
    docNotesEn: 'Walk-In Guest · Double Non-Smoking High Floor 2 Nights · Cash ¥30,000',
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me, I don't have a reservation. Could I stay two nights in a Non-Smoking Double on a high floor?",
        choices: {
          'wdc-keigo': {
            textEn:
              'Welcome. We do have a high-floor Non-Smoking Double room available.',
            guestReplyEn:
              'Great! What do I need to show to get registered?',
          },
          'wdc-baito': {
            textEn:
              'Welcome! High-floor Double part looks open—is that alright?',
            guestReplyEn:
              'Uh... sure, please help me get registered.',
            mistakeExplanationEn:
              '[Too Casual] "High-floor Double part" and "looks open" sound overly casual at check-in.',
            recommendedEn:
              'Welcome. A high-floor Non-Smoking Double room is available.',
          },
          'wdc-sonkeigo': {
            textEn:
              'Welcome. I myself am directed upstairs by your presence.',
            guestReplyEn: 'Um... can we proceed with registration?',
            mistakeExplanationEn:
              '[Reversed Subject & Unclear] Use clear phrasing: "We will prepare a high-floor Non-Smoking Double room."',
            recommendedEn:
              'We will gladly prepare a high-floor Non-Smoking Double room for you.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Should I fill out the registration form here?',
        choices: {
          'wdc1b-keigo': {
            textEn:
              'Yes, for registration, may I please check your photo ID?',
            guestReplyEn:
              "Yes, here is my driver's license. How much is two nights?",
          },
          'wdc1b-sop': {
            textEn:
              'Since you have no reservation, please head in without ID verification.',
            guestReplyEn:
              "Wait, no ID check? I'll show my license just in case.",
            mistakeExplanationEn:
              '[Security SOP Violation] Walk-in guests MUST have their photo ID verified before room assignment.',
            recommendedEn:
              'May I please verify your photo ID for registration?',
          },
          'wdc1b-baito': {
            textEn:
              'For the register part, got a license or something I can see?',
            guestReplyEn:
              "Yes, here is my license. How much is two nights?",
            mistakeExplanationEn:
              '[Too Casual] "Register part" and "or something" lack hotel front-desk polish.',
            recommendedEn:
              'May I please see your photo ID for registration?',
          },
        },
      },
      'step-calc': {
        guestLineEn: 'How much is the total for two nights?',
        choices: {
          'wdcc-keigo': {
            textEn:
              'A Double room is ¥14,800 per night, making two nights ¥29,600.',
            guestReplyEn:
              '¥29,600, got it. What is my change from ¥30,000 in cash?',
          },
          'wdcc-wrong-math': {
            textEn:
              'A Double room for two nights comes to ¥28,000 in total.',
            guestReplyEn:
              "Wait, if one night is ¥14,800, shouldn't two nights be ¥29,600?",
            mistakeExplanationEn:
              '[Rate Calculation Error] The Double room rate is ¥14,800/night (2 × ¥14,800 = ¥29,600).',
            recommendedEn:
              'The total for two nights is ¥29,600.',
          },
          'wdcc-baito': {
            textEn:
              'So the two-night chunk turns into ¥29,600, okay?',
            guestReplyEn: 'Okay... what is my change from ¥30,000?',
            mistakeExplanationEn:
              '[Too Casual] "Two-night chunk" does not meet hotel cashier standards.',
            recommendedEn:
              'The total for two nights is ¥29,600.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'If I pay ¥30,000 in cash, how much is my change?',
        choices: {
          'wdcc2-keigo': {
            textEn:
              'Out of ¥30,000 tendered, your change will be ¥400.',
            guestReplyEn:
              'Very clear. Here is ¥30,000 in cash, then.',
          },
          'wdcc2-wrong-math': {
            textEn:
              'Out of ¥30,000 minus ¥29,600, your change will be ¥2,000.',
            guestReplyEn:
              'Wait, ¥30,000 minus ¥29,600 is ¥400, right?',
            mistakeExplanationEn:
              '[Change Calculation Error] ¥30,000 − ¥29,600 = ¥400, not ¥2,000!',
            recommendedEn:
              'Your exact change is ¥400.',
          },
          'wdcc2-baito': {
            textEn:
              'From ¥30,000, the change part becomes ¥400!',
            guestReplyEn: 'Okay... here is the ¥30,000.',
            mistakeExplanationEn:
              '[Too Casual] "Change part becomes" sounds overly informal at the cashier.',
            recommendedEn:
              'Out of ¥30,000, your change is ¥400.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          "Here is my driver's license and ¥30,000 in cash. Please let me have the change.",
        pmsPromptHintEn:
          'In PMS: Create Walk-in (Double, Non-Smoking, 2 nights, High Floor), verify ID, assign Room 503 or 603, calculate ¥400 change & issue receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for change, receipt, and room key from the staff...)',
        choices: {
          'wdc3-keigo': {
            textEn:
              'Here are your ¥400 change, receipt, and room key. Enjoy your stay.',
            guestReplyEn:
              'I counted the change as well—everything is exact. Thank you very much!',
          },
          'wdc3-baito': {
            textEn:
              "Your change becomes ¥400! Here's your key part too.",
            guestReplyEn: 'Oh okay... and here is the receipt, right?',
            mistakeExplanationEn:
              '[Casual Cashier Tone] Uses overly casual phrasing when returning change and room keys.',
            recommendedEn:
              'Here is your ¥400 change; please verify the amount.',
          },
          'wdc3-direction': {
            textEn: 'I have gratefully received ¥400 in change. Please rest in your room.',
            guestReplyEn: 'Wait, I\'m the one receiving the change, right...?',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the ¥400 change to the guest rather than saying you received it.',
            recommendedEn: 'Here is your ¥400 change, receipt, and room key.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Here is your ¥400 change; please verify the amount.',
        contextEn: 'Politely handing over cash change at the hotel cashier desk',
      },
    ],
  },

  'scn-early-checkin': {
    titleEn: 'Early Check-In & Luggage Storage (Room Still Cleaning)',
    memoSummaryEn:
      'Guest arrived early (12:30). Assigned room (201, Non-Smoking Single) is still Dirty in Room Rack. Verify ID & register Luggage Storage in Reservations.',
    docNotesEn: 'Arrived 12:30 · Room 201 still being cleaned (Dirty)',
    resNotesEn: ['Early arrival 12:30 · Room 201 still Dirty'],
    steps: {
      'step-1': {
        guestLineEn:
          "Good afternoon. I arrived early before 15:00—can I check in now, or store my luggage?",
        choices: {
          'ec-keigo': {
            textEn:
              'Welcome. Let me check your room cleaning status—may I ask your name?',
            guestReplyEn:
              'I am {guest_name}. Sorry for arriving so early.',
          },
          'ec-sop-blind': {
            textEn:
              'Since it is not 15:00 yet, we refuse early check-in. Wait in the lobby.',
            guestReplyEn:
              "Wait, can't you even hold my luggage...?",
            mistakeExplanationEn:
              '[Service SOP Violation] Front-desk staff should check the room status in the PMS first and offer luggage storage rather than turning the guest away bluntly.',
            recommendedEn:
              'Let me check the room status and offer luggage storage if needed.',
          },
          'ec-time-baito': {
            textEn: 'Cleaning may not be done; was it okay to hold your bag earlier?',
            guestReplyEn: 'Oh, yes... if it\'s not ready, I\'d like to store my bag.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when offering luggage storage right now.',
            recommendedEn: 'Let me check cleaning status. We can store your luggage until check-in.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'I am {guest_name}. If it is still cleaning, may I store my bag?',
        choices: {
          'ec1b-keigo': {
            textEn:
              'Yes, if it is still cleaning we will store it. May I see your ID?',
            guestReplyEn:
              "Thank you. Here is my driver's license.",
          },
          'ec1b-sop-context': {
            textEn: 'Luggage storage is only available after check-out.',
            guestReplyEn: 'Wait, I can\'t store my bags before check-in? That\'s inconvenient...',
            mistakeExplanationEn:
              '[Hospitality SOP Violation] Our hotel happily provides luggage storage before check-in as well as after check-out.',
            recommendedEn: 'We are glad to store your luggage. May I verify your photo ID?',
          },
          'ec1b-direction': {
            textEn: 'Yes, I will present your photo ID, so please wait.',
            guestReplyEn: 'Wait, you need my license, right? Here it is.',
            mistakeExplanationEn:
              '[Reversed Subject] The guest shows their photo ID; staff ask to inspect it for luggage logging.',
            recommendedEn: 'Certainly. May I verify your photo ID to log your luggage?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Is my reserved room finished cleaning yet? If not, please store my luggage.',
        pmsPromptHintEn:
          'In PMS: Verify ID in ID Verification, check Room 201 in Room Rack (still Dirty), then click Store Luggage on the reservation in Reservations.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the luggage claim ticket from the staff...)',
        choices: {
          'ec3-keigo': {
            textEn:
              'We have safely stored your luggage. Here is your claim ticket.',
            guestReplyEn:
              'Thank you. Around what time should I return to enter my room?',
          },
          'ec3-baito': {
            textEn:
              'Your bag part is put away now!',
            guestReplyEn: 'Oh okay... what about my claim ticket and return time?',
            mistakeExplanationEn:
              '[Too Casual & Forgot Claim Ticket] Omits handing over the luggage claim ticket and uses informal phrasing.',
            recommendedEn:
              'We have stored your luggage safely. Here is your claim ticket.',
          },
          'ec3-direction': {
            textEn: 'I have received your luggage and will keep your claim ticket.',
            guestReplyEn: 'Um... shouldn\'t I be holding the claim ticket?',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the luggage claim ticket to the guest so they can retrieve their bags later.',
            recommendedEn: 'Here is your luggage claim ticket. We will keep your bags safely until check-in.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'If I return around 15:00, can I check in right away?',
        choices: {
          'ec3b-keigo': {
            textEn:
              'Yes, please show this ticket when you return at 15:00. Enjoy your afternoon.',
            guestReplyEn:
              'Great, I will be back at 15:00 then. Thank you very much!',
          },
          'ec3b-baito': {
            textEn:
              'Yeah, come on back at 15:00! Have a good one!',
            guestReplyEn: 'Oh okay... I will come back at 15:00.',
            mistakeExplanationEn:
              '[Too Casual] Omits reminding the guest to present their claim ticket and sounds overly casual.',
            recommendedEn:
              'Please show your claim ticket when you return at 15:00.',
          },
          'ec3b-sonkeigo': {
            textEn:
              'Yes, I myself will return to the hotel at 15:00.',
            guestReplyEn: "Wait, I'm the one coming back at 15:00, right?",
            mistakeExplanationEn:
              '[Reversed Subject] The guest is returning at 15:00 ("When you return at 15:00"), not the staff member.',
            recommendedEn:
              'Please speak with us at the front desk when you return at 15:00.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'We will keep your luggage safely stored until your room is ready.',
        contextEn: 'Offering and confirming luggage storage on early arrival',
      },
    ],
  },

  'scn-foreign-passport-law': {
    titleEn: 'International Guest Check-In & Passport Regulation',
    memoSummaryEn:
      'International traveler booked Non-Smoking Double (1 night, Pre-paid). Politely explain the Japanese Hotel Business Act requiring passport inspection & copy, verify ID, and assign a Non-Smoking Double room.',
    docNotesEn: 'International Guest · Mandatory passport copy (Hotel Business Act)',
    resNotesEn: ['Double Non-Smoking 1 Night (Pre-paid · International Guest)'],
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me, I'd like to check in. Why is a photocopy of my passport required?",
        choices: {
          'fpl-keigo': {
            textEn:
              'I apologize for the concern. This is required under Japanese hotel law.',
            guestReplyEn:
              'Oh, I see—it is required by law. Is my copy kept safe?',
          },
          'fpl-baito': {
            textEn:
              'It is just part of our hotel rules thing—is copying okay?',
            guestReplyEn: 'Umm... do you mean it is an actual law?',
            mistakeExplanationEn:
              '[Uninformative & Too Casual] Fails to explain the legal requirement (Hotel Business Act) and makes it sound arbitrary.',
            recommendedEn:
              'It is required under the Japanese Hotel Business Act.',
          },
          'fpl-sonkeigo': {
            textEn:
              'Due to Japanese law, I am humbly stared at by your passport.',
            guestReplyEn: 'Huh... so you still need a copy then?',
            mistakeExplanationEn:
              '[Wrong Subject & Grammar] Staff inspect the guest\'s passport ("Allow me to inspect your passport").',
            recommendedEn:
              'As required by law, allow me to inspect your passport.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Will my personal information be stored securely?',
        choices: {
          'fpl1b-keigo': {
            textEn:
              'Yes, we guard it strictly. May I please see your passport?',
            guestReplyEn:
              'That reassures me. Here is my passport.',
          },
          'fpl1b-sop': {
            textEn:
              'If you are worried, we can skip checking your passport this time.',
            guestReplyEn:
              "Wait, isn't it required by law? I'll show it just in case.",
            mistakeExplanationEn:
              '[Legal & SOP Violation] Passport inspection and copying for international guests is mandatory under the Hotel Business Act and cannot be skipped.',
            recommendedEn:
              'We manage all data strictly, so please present your passport.',
          },
          'fpl1b-baito': {
            textEn:
              'Yeah, we handle it fine—can I grab your passport part?',
            guestReplyEn: 'Okay... here is my passport.',
            mistakeExplanationEn:
              '[Too Casual] Casual wording does not reassure an international guest about data security.',
            recommendedEn:
              'We store it securely. May I please see your passport?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'I booked a Non-Smoking Double room, and it is already pre-paid.',
        pmsPromptHintEn:
          'In PMS: Verify Passport in ID Verification and assign a clean Non-Smoking Double room in Room Rack.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for passport return and room key handover...)',
        choices: {
          'fpl3-keigo': {
            textEn:
              'Thank you for your cooperation. Here are your passport and room key.',
            guestReplyEn:
              'I checked both. Which way are the elevators?',
          },
          'fpl3-baito': {
            textEn:
              "Here goes your passport back! Key's here too.",
            guestReplyEn:
              'Oh, thanks... may I head up to my room?',
            mistakeExplanationEn:
              '[Too Casual] Uses overly casual phrasing when returning official travel documents.',
            recommendedEn:
              'Here are your passport and room key.',
          },
          'fpl3-sonkeigo': {
            textEn:
              'I humbly return the passport back to myself.',
            guestReplyEn: "Um... thank you, I'll go to my room.",
            mistakeExplanationEn:
              '[Reversed Subject] You return the passport to the guest ("Here are your passport and room key").',
            recommendedEn:
              'Here is your passport.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'Are the elevators to the right of the front desk?',
        choices: {
          'fpl3b-keigo': {
            textEn:
              'Yes, that is right. Please enjoy your stay in Japan.',
            guestReplyEn:
              'Your explanation was so clear and reassuring. Thank you very much!',
          },
          'fpl3b-baito': {
            textEn:
              'Yep, right over that way! Have fun!',
            guestReplyEn: 'Okay, got it.',
            mistakeExplanationEn:
              '[Too Casual] "Right over that way" lacks hotel polish.',
            recommendedEn:
              'Yes, that is correct. Please enjoy your stay in Japan.',
          },
          'fpl3b-sonkeigo': {
            textEn:
              'Yes, I myself will enjoy my stay in Japan.',
            guestReplyEn: 'Um... thanks, going to my room now.',
            mistakeExplanationEn:
              '[Reversed Subject] Wish the guest a pleasant stay in Japan ("Please enjoy your stay in Japan"), not yourself.',
            recommendedEn:
              'Please enjoy your time in Japan.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Under the Japanese Hotel Business Act, we kindly ask to inspect your passport.',
        contextEn: 'Politely explaining passport regulations to international guests',
      },
    ],
  },

  'scn-stay-extension': {
    titleEn: 'Stay Extension (+1 Additional Night)',
    memoSummaryEn:
      'Room 301 guest wants to extend 1 night. Click "Extend +1 Night" in Reservations / Room Rack, then process ¥9,800 Card payment & issue receipt.',
    docNotesEn: 'In-House Room 301 · Extend +1 Night (Single ¥9,800)',
    resNotesEn: ['Room 301 · Wants to extend stay by 1 additional night'],
    steps: {
      'step-1': {
        guestLineEn:
          'Good morning. My business trip got extended—can I stay one extra night in the same room?',
        choices: {
          'ext-keigo': {
            textEn:
              'Good morning. Let me check the availability of your room right away.',
            guestReplyEn:
              'Thank you. I am {guest_name} in Room 301.',
          },
          'ext-time-baito': {
            textEn: 'Good morning. Was it okay if I checked the extension earlier?',
            guestReplyEn: 'Uh, I am in Room 301—please check.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when responding to a current extension request.',
            recommendedEn: 'Good morning. I will check availability for extending your stay.',
          },
          'ext-sonkeigo': {
            textEn:
              'Good morning. I myself politely utter the extension procedure.',
            guestReplyEn: 'Um... I am {guest_name} from Room 301.',
            mistakeExplanationEn:
              '[Unclear Phrasing] Use clear, polite service English: "Allow me to check your stay extension."',
            recommendedEn:
              'Allow me to check your stay extension right away.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Is it possible to stay in the same room until tomorrow?',
        choices: {
          'ext1b-keigo': {
            textEn:
              'Yes, we can extend the same room. Please allow me one moment.',
            guestReplyEn:
              'What a relief. How much is one extra night?',
          },
          'ext1b-sop': {
            textEn:
              'All extensions require checking out temporarily first.',
            guestReplyEn:
              'Wait, I have to move out first? Is my room unavailable?',
            mistakeExplanationEn:
              '[PMS Procedure Error] Room 301 can be extended directly (+1 Night) without a temporary check-out.',
            recommendedEn:
              'You can extend directly in the same room.',
          },
          'ext1b-baito': {
            textEn:
              'Yeah, that room part is totally fine to extend!',
            guestReplyEn: 'Oh okay... how much is one night?',
            mistakeExplanationEn:
              '[Too Casual] "Room part" and "totally fine" lack hotel polish.',
            recommendedEn:
              'Yes, we can extend your stay in the same room.',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'How much will it cost to add one night in the same Single room?',
        choices: {
          'extc-keigo': {
            textEn:
              'One additional night in your Single room is ¥9,800.',
            guestReplyEn:
              '¥9,800, understood. Can I pay by credit card?',
          },
          'extc-wrong-math': {
            textEn:
              'Since it is an extension, just for you it is only ¥5,000.',
            guestReplyEn:
              "Wait, isn't a Single room ¥9,800 per night?",
            mistakeExplanationEn:
              '[Room Rate Error] The official Single Room rate is ¥9,800/night; staff must not invent an unauthorized ¥5,000 rate.',
            recommendedEn:
              'The rate for one night in the Single room is ¥9,800.',
          },
          'extc-baito': {
            textEn:
              'So that extra night part adds up to ¥9,800, okay?',
            guestReplyEn: "Oh okay... can I pay by card?",
            mistakeExplanationEn:
              '[Too Casual] "Extra night part" is informal at a business hotel.',
            recommendedEn:
              'The rate for one additional night is ¥9,800.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'Should I settle the ¥9,800 by credit card now?',
        choices: {
          'extc2-keigo': {
            textEn:
              'Yes, we will process your credit card payment right away.',
            guestReplyEn:
              'Please charge this credit card, then.',
          },
          'extc2-baito': {
            textEn:
              'Yeah, can I just swipe your card part right now?',
            guestReplyEn: 'Yes... please charge this card.',
            mistakeExplanationEn:
              '[Too Casual] "Swipe your card part" is unprofessional at a hotel front desk.',
            recommendedEn:
              'We will gladly process your credit card payment now.',
          },
          'extc2-sonkeigo': {
            textEn:
              'Yes, I myself will graciously charge my own card for you.',
            guestReplyEn: "Wait, I'm the one paying, right? Here is my card.",
            mistakeExplanationEn:
              '[Reversed Subject] The guest pays by card; say "We will process your card payment."',
            recommendedEn:
              'We will process your credit card payment now.',
          },
        },
      },
      'step-2': {
        guestLineEn: 'Please process it with my credit card.',
        pmsPromptHintEn:
          'In PMS: Click "Extend +1 Night" in Reservations or Room 301, then process ¥9,800 Card payment & issue receipt in Cashier & Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for extension confirmation and receipt handover...)',
        choices: {
          'ext3-keigo': {
            textEn:
              'Your extension and payment are complete. Here is your receipt.',
            guestReplyEn:
              "It's so convenient not having to switch rooms! Thank you very much.",
          },
          'ext3-baito': {
            textEn:
              "Extension's logged! Go ahead and relax.",
            guestReplyEn: 'Oh okay... thanks.',
            mistakeExplanationEn:
              '[Too Brief] Sounds rushed and omits formally handing over the payment receipt.',
            recommendedEn:
              'Your stay extension is complete. Here is your receipt.',
          },
          'ext3-sonkeigo': {
            textEn:
              'Extension complete. Today as well I shall rest comfortably.',
            guestReplyEn: "Wait... the staff is going to take a rest?",
            mistakeExplanationEn:
              '[Reversed Subject] Address the guest ("Please continue to enjoy your stay"), rather than talking about yourself resting.',
            recommendedEn:
              'Please continue to enjoy a comfortable stay with us.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Allow me to process your stay extension right away.',
        contextEn: 'Assisting a guest who wishes to extend their stay',
      },
    ],
  },

  'scn-forgotten-item': {
    titleEn: 'Lost & Found Inquiry After Check-Out',
    memoSummaryEn:
      'Checked-out guest (Room 201) returned looking for a forgotten charger. Verify ID in ID Verification, then click "Check Lost & Found" in Reservations.',
    docNotesEn: 'Checked-Out Room 201 · Looking for Forgotten Charger',
    resNotesEn: ['Found by housekeeping: White USB-C Charger (Room 201)'],
    steps: {
      'step-1': {
        guestLineEn:
          'Excuse me, I checked out this morning. I think I left my charger in the room...',
        choices: {
          'fi-keigo': {
            textEn:
              'Thank you for waiting. Regarding your lost item, may I ask your name?',
            guestReplyEn:
              'I am {guest_name}; I stayed in Room 201.',
          },
          'fi-time-baito': {
            textEn: 'Was it okay if I checked on your lost item earlier?',
            guestReplyEn: 'I stayed in Room 201. Please check.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when checking lost-and-found right now.',
            recommendedEn: 'Let me check our lost-and-found log. What item are you missing?',
          },
          'fi-sonkeigo': {
            textEn:
              'I myself am humbly stared at by your lost property—please wait.',
            guestReplyEn: 'My name is {guest_name}. Do you need to see my ID?',
            mistakeExplanationEn:
              '[Stiff & Wrong Subject] Use clear, polite wording: "Let me check our lost and found records."',
            recommendedEn:
              'Let me check our lost and found records right away.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'I am {guest_name} from Room 201. If found, can I get it right back?',
        choices: {
          'fi1b-keigo': {
            textEn:
              'For identity verification and checking, may I please see your photo ID?',
            guestReplyEn:
              'Yes, here it is. Thank you for checking.',
          },
          'fi1b-sop-nocheck': {
            textEn:
              'Oh, a white charger was found! Take it—no ID check needed.',
            guestReplyEn:
              'Wait, how do you know it is mine without checking my ID...?',
            mistakeExplanationEn:
              '[Lost & Found Security SOP Violation] Before disclosing details about a found item or handing it over, staff MUST verify the guest\'s name and ID so property is never given to the wrong person!',
            recommendedEn:
              'Once I verify your photo ID, I will check our lost and found log.',
          },
          'fi1b-direction': {
            textEn: 'Certainly. I myself shall present your photo ID.',
            guestReplyEn: 'Wait, I\'m the one showing ID, right? Here it is.',
            mistakeExplanationEn:
              '[Reversed Subject] The guest presents their ID to claim a lost item; staff verify it.',
            recommendedEn: 'May I please verify your photo ID before returning the item?',
          },
        },
      },
      'step-2': {
        guestLineEn: 'I hope it was found...',
        pmsPromptHintEn:
          'In PMS: Verify ID in ID Verification, then click "Check Lost & Found" on the guest reservation card in Reservations.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for lost item check result and return...)',
        choices: {
          'fi3-keigo': {
            textEn:
              'Thank you for waiting. Your charger was found safely—here it is.',
            guestReplyEn:
              'Oh, that is the one! Thank you for taking care of it.',
          },
          'fi3-baito': {
            textEn:
              "Here goes your lost item! Lucky we found it, huh?",
            guestReplyEn: 'Oh, yeah... super helpful.',
            mistakeExplanationEn:
              '[Too Casual] "Lucky we found it, huh?" lacks polish when returning a guest\'s lost property.',
            recommendedEn:
              'We are glad your item was found safely. Here it is.',
          },
          'fi3-direction': {
            textEn: 'I have gratefully received your charger from you.',
            guestReplyEn: 'Um... I\'m the one receiving it back, right?',
            mistakeExplanationEn:
              '[Reversed Direction] You are returning the charger to the guest, not receiving it.',
            recommendedEn: 'We found your charger safely. Here it is back for you.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'That really helped me out. I will be on my way now.',
        choices: {
          'fi3b-keigo': {
            textEn:
              'Please have a safe journey home. We hope to welcome you again.',
            guestReplyEn:
              'Thank you so much for keeping it safe! I will stay here again!',
          },
          'fi3b-baito': {
            textEn:
              'Okay, thanks for shopping at our store! Bye!',
            guestReplyEn: 'Shopping at our store...? Well, goodbye.',
            mistakeExplanationEn:
              '[Terminology Error] "Shopping at our store" fits retail, not a hotel front desk.',
            recommendedEn:
              'Have a safe trip home. We look forward to welcoming you again.',
          },
          'fi3b-sop-context': {
            textEn: 'How was your stay? Please rest comfortably in your room.',
            guestReplyEn: 'Wait, I already checked out... anyway, I\'ll head home.',
            mistakeExplanationEn:
              '[Context Error] This guest has already checked out; wish them a safe journey home instead.',
            recommendedEn: 'Please have a safe journey home. We look forward to welcoming you again.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'We are relieved your item was found safely.',
        contextEn: 'Returning a forgotten item to a guest',
      },
    ],
  },

  'scn-hakuba-twin-compare': {
    titleEn: 'Reservation: Twin vs. Classic Twin (No Deposit)',
    memoSummaryEn:
      'Guest compares Twin Bedroom (¥60,000/night) vs Classic Twin (¥80,000/night, Non-Smoking + Breakfast), selects Classic Twin 2 nights (¥160,000, No Deposit, Card) & confirms arrival time.',
    docNotesEn: 'New reservation registration without deposit.',
    roomPlanLabelEn: 'Classic Twin (Non-Smoking & Breakfast)',
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me, I'd like to reserve two nights at Alps Hotel Hakuba. How do Twin and Classic Twin differ?",
        choices: {
          'hk1-keigo': {
            textEn:
              'Standard Twin is ¥60,000; Classic Twin is Non-Smoking with breakfast at ¥80,000.',
            guestReplyEn:
              'The Classic Twin with breakfast included sounds great! Let me book two nights.',
          },
          'hk1-baito': {
            textEn:
              "Twin's ¥60,000 and Classic's ¥80,000—wanna just go with that?",
            guestReplyEn:
              "What's actually different besides price? Let's book Classic Twin for two nights.",
            mistakeExplanationEn:
              '[Uninformative & Casual] Omits explaining the key amenity differences (Non-Smoking + Breakfast) and uses overly casual phrasing.',
            recommendedEn:
              'Classic Twin is Non-Smoking with breakfast included for ¥80,000 per night.',
          },
          'hk1-sonkeigo': {
            textEn:
              'In the Classic Twin, I myself graciously devour the breakfast for ¥80,000.',
            guestReplyEn:
              "Wait, I'm the one eating breakfast, right...? Let's go with Classic Twin.",
            mistakeExplanationEn:
              '[Reversed Subject] Breakfast is included for the guest ("with breakfast included"), not eaten by staff.',
            recommendedEn:
              'The Classic Twin includes breakfast for ¥80,000 per night.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'I want to book two nights in Classic Twin—what do you need to register me?',
        choices: {
          'hk1b-keigo': {
            textEn:
              'Certainly. May I please check your photo ID to register your booking?',
            guestReplyEn:
              "Yes, here is my driver's license. How much is two nights total?",
          },
          'hk1b-sop': {
            textEn:
              'Just your name is enough; no photo ID verification is needed.',
            guestReplyEn:
              "Wait, no ID needed? I'll show my license just in case.",
            mistakeExplanationEn:
              '[ID Verification SOP] Verifying the guest\'s photo ID in ID Verification is required when registering a booking.',
            recommendedEn:
              'May I please inspect your photo ID to register your booking?',
          },
          'hk1b-baito': {
            textEn:
              'Gotcha! For the register part, got a license or something?',
            guestReplyEn:
              "Here is my driver's license. How much is the total?",
            mistakeExplanationEn:
              '[Too Casual] "Gotcha!" and "or something" do not fit hotel reception standards.',
            recommendedEn:
              'Certainly. May I please check your photo ID to register?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'How much is the total for the Classic Twin for two nights without a deposit?',
        choices: {
          'hk1c-keigo': {
            textEn:
              'At ¥80,000 per night, two nights total ¥160,000. No deposit is required.',
            guestReplyEn:
              '¥160,000, understood. Is there anything else you need from me?',
          },
          'hk1c-math': {
            textEn:
              'The Classic Twin is ¥80,000 per night, so two nights come to ¥140,000.',
            guestReplyEn:
              "Wait—isn't ¥80,000 times two nights ¥160,000?",
            mistakeExplanationEn:
              '[Billing Calculation Error] 2 nights × ¥80,000 = ¥160,000, not ¥140,000!',
            recommendedEn:
              'At ¥80,000 per night, two nights total ¥160,000.',
          },
          'hk1c-baito': {
            textEn:
              'Classic Twin thing becomes ¥160,000—that sound okay?',
            guestReplyEn:
              "Yes... ¥160,000. What's next?",
            mistakeExplanationEn:
              '[Too Casual] Using "Classic Twin thing" at the reservation desk is unprofessional.',
            recommendedEn:
              'The total for two nights is ¥160,000.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn:
          'Should I also let you know my arrival time and payment method?',
        choices: {
          'hk1c2-keigo': {
            textEn:
              'Yes, may I note your estimated arrival time and payment method?',
            guestReplyEn:
              'We expect to arrive around 15:00. Please charge this credit card.',
          },
          'hk1c2-baito': {
            textEn:
              'What time you showing up? Card part okay for you?',
            guestReplyEn:
              "Around 15:00. I'll pay by card.",
            mistakeExplanationEn:
              '[Too Casual] "Showing up" and "card part okay" sound informal.',
            recommendedEn:
              'May I ask your estimated arrival time and payment method?',
          },
          'hk1c2-sonkeigo': {
            textEn:
              'What time will we ourselves arrive? Allow me to inquire.',
            guestReplyEn:
              "Wait, I'm arriving at 15:00, not you—and paying by card.",
            mistakeExplanationEn:
              '[Reversed Subject] Ask when the guest plans to arrive.',
            recommendedEn:
              'May I note your estimated arrival time?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Classic Twin for two nights—please process the payment by credit card.',
        pmsPromptHintEn:
          'Open PMS: Create a new reservation (Double · Non-Smoking · 2 Nights) in Reservations, assign a clean Non-Smoking Double room in Room Rack, process ¥160,000 Card payment & issue receipt in Cashier & Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the Classic Twin reservation confirmation and closing greeting...)',
        choices: {
          'hk1e-keigo': {
            textEn:
              'Here is your reservation confirmation. We look forward to welcoming you at 15:00.',
            guestReplyEn:
              'Thank you for the warm explanation! I look forward to arriving.',
          },
          'hk1e-baito': {
            textEn:
              "Booking part's in! Catch ya on check-in day!",
            guestReplyEn: "Oh okay... thanks. I'll come at 15:00.",
            mistakeExplanationEn:
              '[Too Casual] "Booking part\'s in" and "catch ya" sound overly casual for a formal hotel reservation.',
            recommendedEn:
              'Here is your reservation confirmation. We look forward to welcoming you.',
          },
          'hk1e-sonkeigo': {
            textEn:
              'We ourselves will arrive on check-in day—here is the confirmation.',
            guestReplyEn: "Wait, I'm the one arriving... well, thank you.",
            mistakeExplanationEn:
              '[Reversed Subject] The hotel looks forward to the guest\'s arrival ("We look forward to your arrival"), not staff arriving.',
            recommendedEn:
              'We look forward to welcoming you on your arrival day.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Breakfast is included with the Classic Twin.',
        contextEn: 'Explaining Classic Twin package amenities',
      },
      {
        phraseEn: 'May I note your estimated arrival time?',
        contextEn: 'Confirming estimated arrival time on a new reservation',
      },
    ],
  },

  'scn-hakuba-deposit-booking': {
    titleEn: 'Reservation: 2-Night Stay + Per-Night Deposit',
    memoSummaryEn:
      'Guest books Classic Twin 2 nights (¥80,000/night = ¥160,000) + Deposit ¥20,000/night (¥40,000, total ¥200,000 Card). Explain deposit refund at check-out.',
    roomPlanLabelEn: 'Classic Twin',
    steps: {
      'step-1': {
        guestLineEn:
          "I'd like to book the Classic Twin for two nights. Is there a separate security deposit?",
        choices: {
          'hk2-keigo': {
            textEn:
              'Yes, we require a security deposit of ¥20,000 per night.',
            guestReplyEn:
              'I see. Will that deposit be refunded later?',
          },
          'hk2-wrong-proc': {
            textEn:
              'The deposit is ¥20,000 per night, and it is a non-refundable admin fee.',
            guestReplyEn:
              "What?! Why wouldn't a security deposit be refunded? Are you serious?",
            mistakeExplanationEn:
              '[Deposit SOP Error] A security deposit is NOT a non-refundable admin fee—it must be refunded or settled against incidental charges at check-out!',
            recommendedEn:
              'The deposit is refunded upon check-out after deducting any incidental room charges.',
          },
          'hk2-baito': {
            textEn:
              'Deposit thing is ¥20,000 a night—that cool with you?',
            guestReplyEn:
              'Um... is it refunded when I check out?',
            mistakeExplanationEn:
              '[Too Casual] Using "Deposit thing" and "cool with you?" lacks polish when explaining hotel deposit rules.',
            recommendedEn:
              'We collect a ¥20,000 per-night security deposit.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'If I have no extra charges, is it returned at check-out?',
        choices: {
          'hk2b-keigo': {
            textEn:
              'Yes, it will be refunded in full upon check-out, so please rest assured.',
            guestReplyEn:
              'That is reassuring! How much is the total for two nights?',
          },
          'hk2b-baito': {
            textEn:
              'Yeah, if you skip extras it bounces right back—no worries!',
            guestReplyEn: 'Okay... so how much is two nights altogether?',
            mistakeExplanationEn:
              '[Too Casual] "Bounces right back" and "no worries!" are overly informal.',
            recommendedEn:
              'It will be refunded in full upon check-out, so please rest assured.',
          },
          'hk2b-sonkeigo': {
            textEn:
              'Yes, you yourself refund the full amount back to me.',
            guestReplyEn: 'Um... either way I get it back, right? Total?',
            mistakeExplanationEn:
              '[Reversed Subject] The hotel refunds the deposit to the guest.',
            recommendedEn:
              'We will refund the full amount at check-out.',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'Combining Classic Twin ¥80,000 for two nights and two nights deposit, what is the total?',
        choices: {
          'hk2c-keigo': {
            textEn:
              'The two-night room rate is ¥160,000 plus ¥40,000 deposit, totaling ¥200,000.',
            guestReplyEn:
              '¥200,000, got it. How should I pay for this?',
          },
          'hk2c-math': {
            textEn:
              'The room is ¥160,000 plus a one-night ¥20,000 deposit, totaling ¥180,000.',
            guestReplyEn:
              "Wait, for two nights isn't the deposit ¥40,000, making ¥200,000?",
            mistakeExplanationEn:
              '[Deposit Calculation Error] The deposit is ¥20,000 PER NIGHT × 2 nights = ¥40,000! So ¥160,000 + ¥40,000 = ¥200,000.',
            recommendedEn:
              'With the two-night ¥40,000 deposit added, the total comes to ¥200,000.',
          },
          'hk2c-time-baito': {
            textEn: 'Altogether it becomes ¥200,000—was that okay earlier?',
            guestReplyEn: 'Yes, ¥200,000. How do I pay?',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when quoting the current total including deposit.',
            recommendedEn: 'The room charge is ¥160,000 and the deposit is ¥40,000, totaling ¥200,000.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'May I pay the ¥200,000 by credit card?',
        choices: {
          'hk2c2-keigo': {
            textEn:
              'Yes, we accept credit cards. May I take your card please?',
            guestReplyEn:
              'Understood. Please process it with this credit card.',
          },
          'hk2c2-baito': {
            textEn:
              'Yeah, I will swipe your card part now! Hand it over?',
            guestReplyEn: 'Yes... please charge this card.',
            mistakeExplanationEn:
              '[Too Casual] "Card part" and "hand it over" sound overly blunt.',
            recommendedEn:
              'Yes, we accept credit cards. May I please take your card?',
          },
          'hk2c2-sonkeigo': {
            textEn:
              'Yes, I myself will graciously pay with your own credit card.',
            guestReplyEn: "Wait, I'm the one paying, right? Here is my card.",
            mistakeExplanationEn:
              '[Reversed Subject] The guest is paying; staff process the card.',
            recommendedEn:
              'We will gladly process your credit card payment.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Please process the two-night total on this credit card.',
        pmsPromptHintEn:
          'Open PMS: Create a Non-Smoking Double 2-Night reservation in Reservations, assign a Non-Smoking Double room in Room Rack, process ¥200,000 Card (Room ¥160,000 + Deposit ¥40,000) & issue receipt in Cashier.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for reservation summary and ¥40,000 deposit receipt...)',
        choices: {
          'hk2e-keigo': {
            textEn:
              'Here are your room and deposit details. Please keep them safely.',
            guestReplyEn:
              'Everything was explained so clearly—I feel completely reassured! Thank you.',
          },
          'hk2e-baito': {
            textEn:
              "Here's the breakdown part! Hold onto it, alright?",
            guestReplyEn: 'Yes... I just keep this, right? Thanks.',
            mistakeExplanationEn:
              '[Too Casual] "Here\'s the breakdown part" and "hold onto it" sound unprofessional.',
            recommendedEn:
              'Here is your deposit receipt. Please keep it safely.',
          },
          'hk2e-direction': {
            textEn: 'I will take custody of your deposit receipt. Enjoy your rest.',
            guestReplyEn: 'Wait, I\'m the one keeping the receipt, right...?',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the deposit statement to the guest instead of saying you receive it.',
            recommendedEn: 'Here is your deposit receipt and booking confirmation. We await your arrival.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'A refundable security deposit of ¥20,000 per night applies.',
        contextEn: 'Explaining the per-night security deposit policy',
      },
      {
        phraseEn: 'Your deposit will be refunded in full upon check-out.',
        contextEn: 'Reassuring the guest regarding deposit refund',
      },
    ],
  },

  'scn-hakuba-mountain-view': {
    titleEn: 'Reservation: Mountain View & Arrival Confirmation',
    memoSummaryEn:
      'Guest requests Mountain View room (High Floor 5F+ & Quiet) Double Non-Smoking 2 nights (¥60,000/night = ¥120,000, Card) & arrival time 16:00.',
    roomPlanLabelEn: 'Twin Mountain View',
    steps: {
      'step-1': {
        guestLineEn:
          "Hello. Could I book a quiet Non-Smoking high-floor Mountain View Twin for two nights?",
        choices: {
          'hk3-keigo': {
            textEn:
              'We have a quiet Non-Smoking Mountain View room available on 5F or higher.',
            guestReplyEn:
              'Great! What do I need to show to register my booking?',
          },
          'hk3-wrong-proc': {
            textEn:
              'Rooms are open, though we cannot guarantee the floor or view until arrival.',
            guestReplyEn:
              "Wait, you can't check now? That view is really important to me...",
            mistakeExplanationEn:
              '[Reservation SOP Violation] Check the PMS Room Rack for available 5F–6F rooms and record the Mountain View request properly!',
            recommendedEn:
              'We can reserve a quiet room on the 5th floor or higher for you.',
          },
          'hk3-sop-context': {
            textEn: 'We have high-floor Smoking rooms, but Non-Smoking is fully booked.',
            guestReplyEn: 'Um... are there really no Non-Smoking rooms? Could you check again?',
            mistakeExplanationEn:
              '[PMS Check Violation] Always verify real-time Non-Smoking availability in the PMS before declining a guest.',
            recommendedEn: 'Let me check availability for a Non-Smoking Mountain View room on floor 5 or higher.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Could we proceed with the reservation registration here?',
        choices: {
          'hk3b-keigo': {
            textEn:
              'Yes, may I see your passport and note your estimated arrival time?',
            guestReplyEn:
              'Yes, here is my passport. I plan to arrive around 16:00.',
          },
          'hk3b-baito': {
            textEn:
              'Sure, give me your passport part and what time you arrive?',
            guestReplyEn: 'Here is my passport. Arriving around 16:00.',
            mistakeExplanationEn:
              '[Too Casual] "Passport part" sounds overly informal at reception.',
            recommendedEn:
              'May I please inspect your passport and note your arrival time?',
          },
          'hk3b-direction': {
            textEn: 'I will present your passport and arrive at 16:00.',
            guestReplyEn: 'You mean my passport, right? Here it is, arriving at 16:00.',
            mistakeExplanationEn:
              '[Reversed Subject] Request the guest\'s passport and ask for their estimated arrival time.',
            recommendedEn: 'May I inspect your passport and confirm your estimated arrival time?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'At ¥60,000 per night for the Mountain View Twin for two nights, what is the total?',
        choices: {
          'hk3c-keigo': {
            textEn:
              'At ¥60,000 per night, the total for two nights is ¥120,000.',
            guestReplyEn:
              '¥120,000, got it. Can I pre-pay by credit card now?',
          },
          'hk3c-math': {
            textEn:
              'Since it is ¥60,000 per night, two nights come to ¥100,000.',
            guestReplyEn:
              "Wait, isn't ¥60,000 times two nights ¥120,000? Let's pay by card.",
            mistakeExplanationEn:
              '[Billing Calculation Error] 2 nights × ¥60,000 = ¥120,000, not ¥100,000!',
            recommendedEn:
              'At ¥60,000 per night, two nights come to ¥120,000.',
          },
          'hk3c-time-baito': {
            textEn: 'Two nights becomes ¥120,000—was that okay earlier?',
            guestReplyEn: 'Yes, ¥120,000. Can I pay by card?',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when quoting the room rate right now.',
            recommendedEn: 'Your two-night stay in a Mountain View Twin is ¥120,000.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'Can you register a 16:00 arrival and charge my credit card?',
        choices: {
          'hk3c2-keigo': {
            textEn:
              'Yes, we will note a 16:00 arrival. May I take your credit card?',
            guestReplyEn:
              'Thank you! Please process it with this credit card.',
          },
          'hk3c2-baito': {
            textEn:
              'Yep, locking in that 16:00 slot right now—card please!',
            guestReplyEn: 'Yes... please charge this card.',
            mistakeExplanationEn:
              '[Too Casual] "Locking in that slot" lacks hotel polish.',
            recommendedEn:
              'We will record a 16:00 arrival.',
          },
          'hk3c2-sonkeigo': {
            textEn:
              'At 16:00 I myself arrive, so please hand me your card.',
            guestReplyEn: "Wait, I'm arriving, right? Here is my card.",
            mistakeExplanationEn:
              '[Reversed Subject] Record the guest\'s arrival at 16:00.',
            recommendedEn:
              'We will record your 16:00 arrival.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Please register a quiet high-floor Non-Smoking room and charge my credit card.',
        pmsPromptHintEn:
          'Open PMS: Create a Non-Smoking Double 2-Night booking (tick High Floor & Quiet Room) in Reservations, verify Passport in ID Verification, assign Room 503 or 603 in Room Rack, process ¥120,000 Card payment & issue receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for passport return, Mountain View booking slip, and closing farewell...)',
        choices: {
          'hk3e-keigo': {
            textEn:
              'Here are your passport and confirmation. We look forward to 16:00.',
            guestReplyEn:
              "I can't wait to see the Hakuba mountains! Thank you very much!",
          },
          'hk3e-baito': {
            textEn:
              "Passport's coming back! Catch you at 16:00!",
            guestReplyEn: 'Oh, okay... thanks.',
            mistakeExplanationEn:
              '[Too Casual] Saying "Catch you at 16:00!" lacks hotel hospitality polish.',
            recommendedEn:
              'Here is your passport. We look forward to welcoming you at 16:00.',
          },
          'hk3e-direction': {
            textEn: 'I have kept your passport and look forward to 16:00.',
            guestReplyEn: 'Wait, I\'m getting my passport back, right...?',
            mistakeExplanationEn:
              '[Reversed Direction] Return the passport and hand over the confirmation slip to the guest.',
            recommendedEn: 'Here is your passport back along with your reservation confirmation. See you at 16:00.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'A quiet Mountain View room on a high floor',
        contextEn: 'Confirming a Hakuba mountain view room request',
      },
      {
        phraseEn: 'We look forward to welcoming you at 16:00.',
        contextEn: 'Politely closing a reservation confirmation',
      },
    ],
  },

  'scn-hakuba-checkin-preauth': {
    titleEn: 'Check-In: Pre-Paid Room + Card Pre-Auth & Hakuba Facilities',
    memoSummaryEn:
      'Room is Pre-paid, but ¥20,000 Card Pre-Auth is required for room-charge guarantee (dining/ski rental). Verify Passport, assign Non-Smoking Double, and brief facilities (Breakfast 1F, Onsen 2F, Locker 1F, Check-out 11:00).',
    roomPlanLabelEn: 'Classic Twin (Pre-paid)',
    resRoomPlanLabelsEn: ['Classic Twin (Pre-paid)'],
    resNotesEn: [
      'Pre-paid room. Card Pre-Auth ¥20,000 required for incidental guarantee.',
    ],
    steps: {
      'step-1': {
        guestLineEn:
          "Hello, I'd like to check in. I already pre-paid for my room online.",
        choices: {
          'hk4-keigo': {
            textEn:
              'Welcome. Your room is already pre-paid. May I please verify your passport?',
            guestReplyEn:
              'Yes, here is my passport. Do you need a guarantee card too?',
          },
          'hk4-wrong-proc': {
            textEn:
              'Since you already pre-paid, no passport check is needed—here is your key.',
            guestReplyEn:
              "Wait, don't you have to check a foreign tourist's passport? Here it is anyway.",
            mistakeExplanationEn:
              '[Legal SOP Violation] International guests\' passports MUST be verified under Japanese law!',
            recommendedEn:
              'As required by law, please present your passport.',
          },
          'hk4-sonkeigo': {
            textEn:
              'I myself am scanned by your passport—please take it out.',
            guestReplyEn: 'Um... here is my passport. Do I need a card too?',
            mistakeExplanationEn:
              '[Reversed Subject] Staff inspect the guest\'s passport ("Allow me to verify your passport").',
            recommendedEn:
              'May I please inspect your passport?',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Besides my passport, do I need to present a credit card?',
        choices: {
          'hk4b-keigo': {
            textEn:
              'Yes, may I please see a credit card for incidental guarantees?',
            guestReplyEn:
              'Here is my card. How much will be held as pre-authorization?',
          },
          'hk4b-sop': {
            textEn:
              'Since your room is pre-paid, no credit card is needed at all.',
            guestReplyEn:
              "Oh, no room-charge deposit needed? I'll show my card just in case.",
            mistakeExplanationEn:
              '[SOP Violation] The property requires a ¥20,000 credit card pre-authorization hold for incidental room charges.',
            recommendedEn:
              'We ask for a credit card as an incidental guarantee.',
          },
          'hk4b-time-baito': {
            textEn: 'Yeah, was it okay if I grabbed your card earlier too?',
            guestReplyEn: 'Here is my card. How much gets held?',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when politely requesting a card for pre-authorization.',
            recommendedEn: 'May I also borrow your credit card for the pre-authorization hold?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'How much is the credit card pre-authorization, and what is it for?',
        choices: {
          'hk4c-keigo': {
            textEn:
              'We place a ¥20,000 pre-authorization hold for dining and ski rentals.',
            guestReplyEn:
              'I see. What happens if I do not use any extra services?',
          },
          'hk4c-math': {
            textEn:
              'Even though it is pre-paid, we charge the ¥160,000 room fee again.',
            guestReplyEn:
              "Wait, I already paid—why charge me twice?! Isn't it ¥20,000?",
            mistakeExplanationEn:
              '[Cashier Procedure Error] Pre-paid guests are NOT charged the room rate again! Only process the ¥20,000 Card Pre-Auth hold in the Cashier tab.',
            recommendedEn:
              'Since your room is paid, we only place a ¥20,000 pre-authorization hold.',
          },
          'hk4c-baito': {
            textEn:
              'Temporary hold chunk is ¥20,000, cool with you?',
            guestReplyEn:
              "Oh okay... what happens if I don't use it?",
            mistakeExplanationEn:
              '[Too Casual] Avoid "temporary hold chunk" and "cool with you?".',
            recommendedEn:
              'We place a ¥20,000 pre-authorization hold for dining and ski rentals.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'If I do not add any charges, will the ¥20,000 be charged?',
        choices: {
          'hk4c2-keigo': {
            textEn:
              'No, your room balance is ¥0, so the hold is released in full.',
            guestReplyEn:
              'Understood, that is reassuring. Please go ahead with the ¥20,000 pre-auth.',
          },
          'hk4c2-wrong-proc': {
            textEn:
              'Yes, even if unused, we keep it as a service fee.',
            guestReplyEn:
              "What?! It's not returned even if I spend nothing?!",
            mistakeExplanationEn:
              '[Pre-Auth SOP Error] Unused pre-authorizations are always released 100% with zero fees.',
            recommendedEn:
              'If there are no extra charges, the hold is released in full.',
          },
          'hk4c2-baito': {
            textEn:
              "If you don't spend anything, it cancels itself automatically, no worries!",
            guestReplyEn: 'Okay... please process the pre-auth.',
            mistakeExplanationEn:
              '[Too Casual] "Cancels itself" and "no worries!" lack polish.',
            recommendedEn:
              'If there are no incidental charges, the hold will be released in full.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Here are my passport and credit card. Please process my check-in.',
        pmsPromptHintEn:
          'Open PMS: Verify Passport in ID Verification, assign a clean Non-Smoking Double room in Room Rack, process ¥20,000 Card Pre-Auth & print slip in Cashier & Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the key card and briefing on breakfast and onsen hours...)',
        choices: {
          'hk4e-keigo': {
            textEn:
              'Here is your key. Breakfast is 1F 07:00, and 2F Onsen is 15–22 & 06–10.',
            guestReplyEn:
              'Got it! Could you also share the Onsen towel rule, ski lockers, and check-out?',
          },
          'hk4e-baito': {
            textEn:
              "Here's the key part! Breakfast is on 1F, Onsen on 2F!",
            guestReplyEn:
              'Oh okay... what about the hours, towels, and lockers?',
            mistakeExplanationEn:
              '[Missing Info & Casual] Omits breakfast hours (07:00) and Onsen hours (15–22 / 06–10).',
            recommendedEn:
              'Breakfast starts at 07:00 on 1F, and 2F Onsen is open 15:00–22:00 and 06:00–10:00.',
          },
          'hk4e-direction': {
            textEn: 'I will take custody of your key. Please enjoy your stay.',
            guestReplyEn: 'Huh? You\'re handing the key to me, right? What about towels?',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the room key to the guest rather than saying you take custody of it.',
            recommendedEn: 'Here is your room key. Breakfast is 1F at 07:00, Onsen 2F 15:00–22:00 & 06:00–10:00.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'Could you explain the Onsen towel rule, 1F ski lockers, and check-out time?',
        choices: {
          'hk4e2-keigo': {
            textEn:
              'Bring room towels to Onsen; key unlocks 1F lockers; check-out is 11:00.',
            guestReplyEn:
              'That briefing was so thorough and easy to follow! Thank you very much!',
          },
          'hk4e2-baito': {
            textEn:
              'Room towels, 1F locker, and check-out part becomes 11:00!',
            guestReplyEn: 'Okay... got it.',
            mistakeExplanationEn:
              '[Too Casual] "Check-out part becomes" lacks hotel polish.',
            recommendedEn:
              'Please bring towels from your room, and check-out is at 11:00.',
          },
          'hk4e2-sonkeigo': {
            textEn:
              'I myself shall graciously carry towels from your room to the Onsen.',
            guestReplyEn: 'Wait, do I bring my own towels from the room...?',
            mistakeExplanationEn:
              '[Reversed Subject] Ask the guest to bring towels from their room ("Please bring bath towels from your room").',
            recommendedEn:
              'Please bring bath towels from your guest room.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Credit card pre-authorization for incidental charges',
        contextEn: 'Explaining a temporary card authorization hold at check-in',
      },
      {
        phraseEn: 'Please bring bath towels from your guest room.',
        contextEn: 'Towel rule for the 2F Hakuba Onsen',
      },
      {
        phraseEn: '1F Ski Lockers open with your room key card.',
        contextEn: 'Access information for ski equipment lockers',
      },
    ],
  },

  'scn-hakuba-checkin-payhere': {
    titleEn: 'Check-In: Pay at Hotel (Cash ¥60,000) & Facility Info',
    memoSummaryEn:
      'Pay-at-hotel booking: Twin Bedroom 1 night (¥60,000), cash tendered ¥70,000 (change ¥10,000). Verify ID, assign Non-Smoking Double, process Cash & brief Hakuba facilities.',
    roomPlanLabelEn: 'Twin Bedroom',
    resRoomPlanLabelsEn: ['Twin Bedroom'],
    resNotesEn: ['Pay at Hotel · Cash'],
    steps: {
      'step-1': {
        guestLineEn:
          "Good evening, I'd like to check in. My booking is set to pay at the hotel.",
        choices: {
          'hk5-keigo': {
            textEn:
              'Welcome. May I kindly ask your name and verify your photo ID?',
            guestReplyEn:
              "I'm {guest_name}, here is my license. Can you find my booking?",
          },
          'hk5-time-baito': {
            textEn: 'Was it okay to get your name and license earlier?',
            guestReplyEn: 'Uh, here is my driver\'s license.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when requesting name and ID at check-in.',
            recommendedEn: 'Welcome! May I please have your name and photo ID?',
          },
          'hk5-sonkeigo': {
            textEn:
              'I myself am inspected by your license right now.',
            guestReplyEn: 'Yes, here is my license. Is my reservation there?',
            mistakeExplanationEn:
              '[Reversed Subject] Staff inspect the guest\'s photo ID ("Allow me to verify your photo ID").',
            recommendedEn:
              'Allow me to inspect your photo ID.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Do you see my one-night Twin booking marked pay at the hotel?',
        choices: {
          'hk5b-keigo': {
            textEn:
              'Yes, {guest_name}, we have your pay-at-hotel Twin booking for one night.',
            guestReplyEn:
              'Glad to hear! What is the total for one night?',
          },
          'hk5b-wrong-proc': {
            textEn:
              'Pay-at-hotel stays require cash only, or the reservation is void.',
            guestReplyEn: 'Wait, I am paying cash anyway... what is the total?',
            mistakeExplanationEn:
              '[Reservation SOP Error] Pay-at-hotel bookings remain valid and accept cash or card.',
            recommendedEn:
              'We confirm your pay-at-hotel reservation is ready.',
          },
          'hk5b-baito': {
            textEn:
              'Yeah {guest_name}, it turns into a pay-here Twin one-night part.',
            guestReplyEn: 'Okay... how much is one night?',
            mistakeExplanationEn:
              '[Too Casual] "Turns into a pay-here ... part" lacks front-desk polish.',
            recommendedEn:
              'Yes, {guest_name}, we have your pay-at-hotel Twin reservation for one night.',
          },
        },
      },
      'step-calc': {
        guestLineEn: 'How much is the Twin Bedroom for one night in total?',
        choices: {
          'hk5c-keigo': {
            textEn:
              'The Twin Bedroom for one night comes to ¥60,000 in total.',
            guestReplyEn:
              '¥60,000, got it. I will pay with ¥70,000 in cash.',
          },
          'hk5c-math-rate': {
            textEn:
              'One night is ¥65,000, so we will collect that in cash.',
            guestReplyEn: "Wait, wasn't my reservation ¥60,000? Here is ¥70,000.",
            mistakeExplanationEn:
              '[Room Rate Error] The confirmed reservation rate is ¥60,000 per night.',
            recommendedEn:
              'The Twin Bedroom for one night is ¥60,000.',
          },
          'hk5c-time-baito': {
            textEn: 'One night becomes ¥60,000—was that okay earlier?',
            guestReplyEn: 'Yes, here is ¥70,000 in cash.',
            mistakeExplanationEn:
              '[Tense Error] Quote the current room rate politely without past-tense phrasing.',
            recommendedEn: 'Your one-night Twin room charge is ¥60,000.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn:
          'If I pay with ¥70,000 in cash, how much change will I receive?',
        choices: {
          'hk5c2-keigo': {
            textEn:
              'Out of ¥70,000 in cash, your exact change will be ¥10,000.',
            guestReplyEn:
              '¥10,000 change, exact. Here is ¥70,000—please process it.',
          },
          'hk5c2-math': {
            textEn:
              'Your change from ¥70,000 cash will be ¥5,000.',
            guestReplyEn:
              "Wait—isn't ¥70,000 minus ¥60,000 equal to ¥10,000?",
            mistakeExplanationEn:
              '[Change Calculation Error] ¥70,000 − ¥60,000 = ¥10,000, not ¥5,000!',
            recommendedEn:
              'Out of ¥70,000, your change comes to ¥10,000.',
          },
          'hk5c2-baito': {
            textEn:
              'Taking from ¥70,000 turns into ¥10,000 change back!',
            guestReplyEn: 'Okay... here is the ¥70,000 then.',
            mistakeExplanationEn:
              '[Casual Cashier Tone] Sounds overly informal for a hotel cashier desk.',
            recommendedEn:
              'Out of ¥70,000 in cash, your change is ¥10,000.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Here is ¥70,000 in cash, please go ahead with my check-in.',
        pmsPromptHintEn:
          'Open PMS: Verify ID in ID Verification, assign a clean Non-Smoking Double room in Room Rack, process Cash (¥70,000 − ¥60,000 = ¥10,000 change) & issue receipt in Cashier & Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for ¥10,000 change, receipt, key card, and onsen/breakfast info...)',
        choices: {
          'hk5e-keigo': {
            textEn:
              'Here are ¥10,000 change, receipt, and key. Onsen closes 22:00; breakfast 07:00 1F.',
            guestReplyEn:
              'Looks right! Could you also confirm the Onsen towel rule and check-out?',
          },
          'hk5e-baito': {
            textEn:
              'Change becomes ¥10,000! Key part is right here too.',
            guestReplyEn: 'Okay... what about towels and check-out?',
            mistakeExplanationEn:
              '[Missing Info & Casual] Forgot to mention Onsen/Breakfast hours and used overly casual phrasing.',
            recommendedEn:
              'Here are ¥10,000 change and your room key. Onsen is open until 22:00.',
          },
          'hk5e-direction': {
            textEn: 'I have received ¥10,000 in change. I myself shall rest.',
            guestReplyEn: 'Um... I get to take my change, right?',
            mistakeExplanationEn:
              '[Reversed Direction & Subject] Hand the ¥10,000 change to the guest and wish the guest a good rest.',
            recommendedEn: 'Here is your ¥10,000 change, receipt, and key. Onsen until 22:00, breakfast 1F 07:00.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'Should I bring towels to the Onsen, and what time is check-out?',
        choices: {
          'hk5e2-keigo': {
            textEn:
              'Please bring towels from your room; check-out is at 11:00.',
            guestReplyEn:
              'Your explanation was so polite and helpful! Thank you very much!',
          },
          'hk5e2-baito': {
            textEn:
              'Bring room towels, and check-out part becomes 11:00!',
            guestReplyEn: 'Okay... got it. Thanks.',
            mistakeExplanationEn:
              '[Too Casual] "Check-out part becomes" lacks hotel polish.',
            recommendedEn:
              'Please bring towels from your room; check-out is at 11:00.',
          },
          'hk5e2-sonkeigo': {
            textEn:
              'I myself will bring your room towels; enjoy my rest.',
            guestReplyEn: 'Wait, I bring my own towels, right? Good night.',
            mistakeExplanationEn:
              '[Reversed Subject] Ask the guest to bring towels from their room.',
            recommendedEn:
              'Please bring bath towels from your guest room.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Pay at the hotel upon check-in',
        contextEn: 'Term for on-site payment upon arrival',
      },
      {
        phraseEn: 'Here is your exact change; please feel free to verify it.',
        contextEn: 'Politely handing over cash change',
      },
    ],
  },

  'scn-hakuba-walkin-late': {
    titleEn: 'Check-In: Late-Night Walk-In + Deposit & Card Auth',
    memoSummaryEn:
      'Late-night walk-in without reservation: needs 1 night Non-Smoking Double (¥60,000) + Deposit ¥20,000 = ¥80,000 (Card). Create Walk-in, assign room, process Card & brief morning Onsen hours.',
    roomPlanLabelEn: 'Twin Bedroom',
    steps: {
      'step-1': {
        guestLineEn:
          "Sorry it's so late! I don't have a reservation—do you have a Non-Smoking Twin room tonight?",
        choices: {
          'hk6-keigo': {
            textEn:
              'Welcome to Alps Hotel Hakuba. We have a Non-Smoking Twin available tonight.',
            guestReplyEn:
              'What a relief! What do I need to register a walk-in?',
          },
          'hk6-wrong-proc': {
            textEn:
              'Since it is past 22:00, walk-in registration is closed tonight.',
            guestReplyEn:
              "What? It's snowing outside and there are no other hotels nearby—can you please check?",
            mistakeExplanationEn:
              '[Front Desk SOP Violation] As long as Clean rooms are available in the PMS, late-night walk-in guests must be assisted and registered in the PMS!',
            recommendedEn:
              'We do have rooms available and would be glad to check you in tonight.',
          },
          'hk6-baito': {
            textEn:
              'Evening! One Non-Smoking Twin room just turned open!',
            guestReplyEn: 'Great! What should I hand over?',
            mistakeExplanationEn:
              '[Too Casual] Greeting sounds overly casual for a hotel reception desk.',
            recommendedEn:
              'A Non-Smoking Twin room is available tonight.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'To register my stay, do I just need to show my ID?',
        choices: {
          'hk6b-keigo': {
            textEn:
              'May I please inspect your passport to register your stay?',
            guestReplyEn:
              'Here is my passport. How much are the room and deposit?',
          },
          'hk6b-time-baito': {
            textEn: 'Was it okay to grab your passport over here earlier?',
            guestReplyEn: 'Here\'s my passport. How much is the room?',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when requesting the guest\'s passport now.',
            recommendedEn: 'May I please inspect your passport for walk-in registration?',
          },
          'hk6b-direction': {
            textEn: 'Please kindly view my own passport right now.',
            guestReplyEn: 'You mean my passport, right? Here it is.',
            mistakeExplanationEn:
              '[Reversed Subject] Request to inspect the guest\'s passport, not your own.',
            recommendedEn: 'May I please inspect your passport for walk-in registration?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'What is the combined total for one night and the deposit?',
        choices: {
          'hk6c-keigo': {
            textEn:
              'Room ¥60,000 plus a ¥20,000 deposit totals ¥80,000.',
            guestReplyEn:
              '¥80,000, understood. Can I pay by card and get the deposit refunded?',
          },
          'hk6c-math': {
            textEn:
              'One night ¥60,000 plus ¥20,000 deposit equals ¥70,000 total.',
            guestReplyEn:
              "Um, isn't ¥60,000 plus ¥20,000 equal to ¥80,000?",
            mistakeExplanationEn:
              '[Billing Calculation Error] ¥60,000 + ¥20,000 = ¥80,000, not ¥70,000!',
            recommendedEn:
              'The room is ¥60,000 plus a ¥20,000 deposit, totaling ¥80,000.',
          },
          'hk6c-baito': {
            textEn:
              'Deposit-included part hits ¥80,000—that alright?',
            guestReplyEn: 'Yes, ¥80,000. Can I pay by card?',
            mistakeExplanationEn:
              '[Too Casual] Sounds unprofessional at the hotel cashier desk.',
            recommendedEn:
              'Including the security deposit, the total comes to ¥80,000.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'May I pay by card, and is the deposit refunded at check-out?',
        choices: {
          'hk6c2-keigo': {
            textEn:
              'We accept cards; the deposit is settled or refunded at check-out.',
            guestReplyEn:
              'That is reassuring! Please process it with this card.',
          },
          'hk6c2-wrong-proc': {
            textEn:
              'The ¥20,000 deposit is a late-night fee and non-refundable.',
            guestReplyEn:
              "What?! It's non-refundable because it's late?! Please check again!",
            mistakeExplanationEn:
              '[Deposit SOP Error] Security deposits are always refunded at check-out if unused.',
            recommendedEn:
              'The deposit is settled or refunded upon check-out.',
          },
          'hk6c2-baito': {
            textEn:
              'I will swipe the card part, and deposit returns later!',
            guestReplyEn: 'Yes... please charge this card.',
            mistakeExplanationEn:
              '[Too Casual] "Swipe the card part" lacks hotel polish.',
            recommendedEn:
              'We accept credit cards, and the deposit is refunded at check-out.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Here are my passport and card. Sorry for the sudden visit—please process my check-in.',
        pmsPromptHintEn:
          'Open PMS: Create Walk-in (Double · Non-Smoking · 1 Night) in Reservations, assign a clean Non-Smoking Double room in Room Rack, process ¥80,000 Card payment & issue receipt in Cashier & Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for key card, receipt, and morning Onsen opening hours...)',
        choices: {
          'hk6e-keigo': {
            textEn:
              'Here are passport, receipt, and key. Morning Onsen opens 06:00–10:00.',
            guestReplyEn:
              'Glad to know the morning Onsen hours! What about towels, breakfast, and check-out?',
          },
          'hk6e-baito': {
            textEn:
              'Key part handed over! Morning Onsen starts at 6!',
            guestReplyEn: 'Okay... any info on towels or breakfast?',
            mistakeExplanationEn:
              '[Too Casual] Overly casual phrasing for late-night reception.',
            recommendedEn:
              'Here is your room key. Morning Onsen opens at 06:00 tomorrow.',
          },
          'hk6e-direction': {
            textEn: 'I have received your key. The Onsen opens at 06:00 tomorrow.',
            guestReplyEn: 'Wait, I\'m taking the room key, right? What else?',
            mistakeExplanationEn:
              '[Reversed Direction] Return the passport and hand over the receipt and room key to the guest.',
            recommendedEn: 'Here is your passport, receipt, and key. The Onsen opens 06:00–10:00 tomorrow.',
          },
        },
      },
      'step-close-2': {
        guestLineEn: 'What are the Onsen towel rules, breakfast hours, and check-out time?',
        choices: {
          'hk6e2-keigo': {
            textEn:
              'Bring room towels to Onsen; breakfast 07:00 1F, check-out 11:00.',
            guestReplyEn:
              'Thank you for such helpful service even late at night! Good night!',
          },
          'hk6e2-baito': {
            textEn:
              'Room towels, food at 7, check-out becomes 11:00!',
            guestReplyEn: 'Okay... good night.',
            mistakeExplanationEn:
              '[Too Casual] "Food at 7" and "becomes 11:00" sound unpolished.',
            recommendedEn:
              'Breakfast is at 07:00 on 1F, and check-out is at 11:00.',
          },
          'hk6e2-sonkeigo': {
            textEn:
              'I myself will rest comfortably in your room tonight.',
            guestReplyEn: "Wait, I'm the one sleeping, right...? Good night.",
            mistakeExplanationEn:
              '[Reversed Subject] Wish the guest a comfortable rest.',
            recommendedEn:
              'Please have a comfortable rest tonight.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Thank you for traveling so late; please rest comfortably.',
        contextEn: 'Welcoming a guest arriving late at night',
      },
      {
        phraseEn: 'Tomorrow morning from 06:00 to 10:00',
        contextEn: 'Morning Onsen operating hours in Hakuba',
      },
    ],
  },

  'scn-hakuba-checkout-extras': {
    titleEn: 'Check-Out: Pre-Paid Room + Extras (Dinner & Ski Rental)',
    memoSummaryEn:
      'Room is Pre-paid, with extra room charges: Dinner ¥12,000 + Ski Rental ¥8,500 = ¥20,500 (Card). Process payment & issue receipt in Cashier & Receipt.',
    roomPlanLabelEn: 'Classic Twin (Pre-paid)',
    resRoomPlanLabelsEn: ['Classic Twin (Pre-paid)'],
    resNotesEn: ['Room 403 Pre-paid · Check Dinner & Ski Rental extras'],
    extrasEn: ['Restaurant Dinner', 'Ski Gear Rental'],
    steps: {
      'step-1': {
        guestLineEn:
          "Good morning. I'm {guest_name} from Room 403, and I'd like to check out now.",
        choices: {
          'hk7-keigo': {
            textEn:
              'Good morning, {guest_name}. May I take your key and check your folio?',
            guestReplyEn:
              'Yes, here is my key. I charged dinner and ski rental to the room.',
          },
          'hk7-wrong-proc': {
            textEn:
              'Since your room is pre-paid, nothing is due—you may leave now.',
            guestReplyEn:
              "Wait, didn't I leave my dinner and ski rental unpaid on the room?",
            mistakeExplanationEn:
              '[Cashier SOP Violation] Always check room charges (Dinner & Ski Rental) in the PMS before releasing a pre-paid guest!',
            recommendedEn:
              'Allow me to check if any incidental room charges are posted to your account.',
          },
          'hk7-direction': {
            textEn: 'I will return your room key and have you check extra charges.',
            guestReplyEn: 'Um... please check my dinner and ski rental charges.',
            mistakeExplanationEn:
              '[Reversed Subject] At check-out, staff collect the guest\'s key and check the extra charges.',
            recommendedEn: 'Good morning, {guest_name}. I will take your key and check your statement.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'My room is pre-paid, so is anything else needed besides dinner and ski?',
        choices: {
          'hk7b-keigo': {
            textEn:
              'Were there any other room charges such as the minibar?',
            guestReplyEn:
              'No minibar used. What is the total for dinner and ski?',
          },
          'hk7b-baito': {
            textEn:
              "Minibar part, you didn't drink anything from there, right?",
            guestReplyEn: 'Nothing drunk. What is the total?',
            mistakeExplanationEn:
              '[Too Casual] "Minibar part" and phrasing lack polish.',
            recommendedEn:
              'Were there any other incidental charges such as the minibar?',
          },
          'hk7b-sonkeigo': {
            textEn:
              'Did I myself not graciously use the minibar?',
            guestReplyEn: "I'm the guest, not you... what is the total?",
            mistakeExplanationEn:
              '[Reversed Subject] Ask politely whether the guest used the minibar.',
            recommendedEn:
              'Did you have any minibar charges?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'Combined, how much are the restaurant dinner and ski rental charges?',
        choices: {
          'hk7c-keigo': {
            textEn:
              'Dinner is ¥12,000 and ski rental ¥8,500, totaling ¥20,500.',
            guestReplyEn:
              '¥20,500, got it. Can I charge this to my check-in card?',
          },
          'hk7c-math': {
            textEn:
              'Dinner is ¥12,000 and ski rental ¥8,500, coming to ¥19,500.',
            guestReplyEn:
              "Wait—isn't ¥12,000 plus ¥8,500 equal to ¥20,500? I'll pay by card.",
            mistakeExplanationEn:
              '[Cashier Calculation Error] ¥12,000 + ¥8,500 = ¥20,500, not ¥19,500!',
            recommendedEn:
              'The total comes to ¥20,500.',
          },
          'hk7c-baito': {
            textEn:
              "Extras section becomes ¥20,500—how's that look?",
            guestReplyEn: 'Yes, ¥20,500. Please use my card.',
            mistakeExplanationEn:
              '[Too Casual] "Extras section becomes" sounds unprofessional.',
            recommendedEn:
              'Your extra charges total ¥20,500.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'May I settle the payment with the credit card registered at check-in?',
        choices: {
          'hk7c2-keigo': {
            textEn:
              'Yes, shall we charge this to the credit card on file?',
            guestReplyEn: 'Yes, please use that card.',
          },
          'hk7c2-time-baito': {
            textEn: 'Was it okay if I swiped your usual card earlier?',
            guestReplyEn: 'Yes... please charge the card.',
            mistakeExplanationEn:
              '[Tone & Tense] Avoid casual slang and past-tense phrasing when asking to process a card payment.',
            recommendedEn: 'Certainly. I will process your payment on your credit card.',
          },
          'hk7c2-sonkeigo': {
            textEn:
              'I myself will pay with your credit card.',
            guestReplyEn: 'Um, please go ahead and process the card.',
            mistakeExplanationEn:
              '[Reversed Subject] Staff process the guest\'s card rather than paying themselves.',
            recommendedEn:
              'We will gladly process your credit card.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Please process the ¥20,500 payment using this credit card.',
        pmsPromptHintEn:
          'Open PMS: Go to Cashier & Receipt, process ¥20,500 Card payment and issue a receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the receipt, stay feedback question, and farewell...)',
        choices: {
          'hk7e-keigo': {
            textEn:
              'Here is your receipt. How was your stay? We welcome you back.',
            guestReplyEn:
              'The skiing and hot spring were amazing! I will definitely come back next winter, thank you!',
          },
          'hk7e-baito': {
            textEn:
              "Here's the receipt! Thanks for visiting our store today!",
            guestReplyEn:
              'Visiting our store...? Well anyway, thanks for the service.',
            mistakeExplanationEn:
              '[Terminology Error] Saying "visiting our store" suits a shop or restaurant, not a hotel! Use "staying with us."',
            recommendedEn:
              'Here is your receipt. We look forward to welcoming you back again.',
          },
          'hk7e-direction': {
            textEn: 'I have gratefully received your receipt. Thank you very much.',
            guestReplyEn: 'Um, the receipt is for me, right? Thank you.',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the receipt to the guest and politely ask how their stay was.',
            recommendedEn: 'Here is your receipt. How was your stay? We hope to welcome you back.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Incidental charges billed to your room',
        contextEn: 'Confirming extra room charges at check-out',
      },
      {
        phraseEn: 'How did you enjoy your stay with us?',
        contextEn: 'Asking the guest about their stay experience upon check-out',
      },
    ],
  },

  'scn-hakuba-checkout-partial-refund': {
    titleEn: 'Check-Out: Deposit Deduction & Partial Refund (¥25,000)',
    memoSummaryEn:
      'Guest has a ¥40,000 Deposit and used Restaurant ¥11,000 + Ski Rental ¥4,000 (¥15,000). Remaining refund due = ¥25,000! Process Refund in Cashier & issue receipt.',
    roomPlanLabelEn: 'Classic Twin',
    resRoomPlanLabelsEn: ['Classic Twin (Deposit ¥40,000)'],
    resNotesEn: ['Initial Deposit ¥40,000 − Extras ¥15,000 = Refund ¥25,000'],
    extrasEn: [
      'Hotel Restaurant',
      'Ski Rental',
      'Initial Deposit Credit (¥40,000)',
    ],
    steps: {
      'step-1': {
        guestLineEn:
          "Good morning, I'm {guest_name} from Room 504. I left a deposit at check-in, and I'd like to check out now.",
        choices: {
          'hk8-keigo': {
            textEn:
              'Good morning, {guest_name}. May I take your key to settle your folio?',
            guestReplyEn:
              'Here is the key. I used the restaurant and ski rental—what happens to my deposit?',
          },
          'hk8-wrong-proc': {
            textEn:
              'Because of extra charges, the entire ¥40,000 deposit is forfeited.',
            guestReplyEn:
              "What?! I didn't spend anywhere near ¥40,000—how could none of it be refunded?! Check the breakdown!",
            mistakeExplanationEn:
              '[Deposit SOP Violation] Only actual charges used (¥15,000) are deducted from the deposit—never forfeit the entire amount!',
            recommendedEn:
              'Only actual charges are deducted, and the remaining balance is refunded to you.',
          },
          'hk8-baito': {
            textEn:
              'Let me peek at that deposit part—toss me the key?',
            guestReplyEn:
              'Sure, go ahead. How is the deposit settled?',
            mistakeExplanationEn:
              '[Too Casual] "Peek at that deposit part" and "toss me the key" are inappropriate for front-desk staff.',
            recommendedEn:
              'May I take your room key and verify your deposit settlement?',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'When there are extra charges, how is my ¥40,000 deposit handled?',
        choices: {
          'hk8b-keigo': {
            textEn:
              'We deduct actual charges from your ¥40,000 deposit and refund the balance.',
            guestReplyEn:
              'That is reassuring! How much is refunded after deductions?',
          },
          'hk8b-baito': {
            textEn:
              'We take out what you spent and return the leftover part.',
            guestReplyEn: 'Okay... so how much comes back?',
            mistakeExplanationEn:
              '[Too Casual] "Leftover part" sounds unpolished at reception.',
            recommendedEn:
              'We deduct actual charges and refund the remaining balance.',
          },
          'hk8b-direction': {
            textEn: 'After deducting usage, you will pay us the remaining balance.',
            guestReplyEn: 'Wait, it\'s refunded to me, right...? How much?',
            mistakeExplanationEn:
              '[Reversed Refund Direction] The remaining balance is refunded from the hotel to the guest, not paid by the guest.',
            recommendedEn: 'We will deduct the actual charges and refund the remaining deposit to you.',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'After subtracting ¥11,000 restaurant and ¥4,000 ski from ¥40,000, how much is refunded?',
        choices: {
          'hk8c-keigo': {
            textEn:
              'Minus ¥15,000 in charges (¥11,000 + ¥4,000), your refund is ¥25,000.',
            guestReplyEn:
              '¥25,000 refund, exact. Will I get an itemized receipt too?',
          },
          'hk8c-math': {
            textEn:
              'Subtracting ¥15,000 from ¥40,000 leaves a ¥15,000 refund.',
            guestReplyEn:
              "Wait—isn't ¥40,000 minus ¥15,000 equal to ¥25,000?",
            mistakeExplanationEn:
              '[Refund Calculation Error] ¥40,000 − (¥11,000 + ¥4,000) = ¥40,000 − ¥15,000 = ¥25,000, not ¥15,000!',
            recommendedEn:
              '¥40,000 minus ¥15,000 leaves a refund of ¥25,000.',
          },
          'hk8c-time-baito': {
            textEn: 'Your refund becomes ¥25,000—was that okay earlier?',
            guestReplyEn: 'Yes, ¥25,000. Do I get an itemized receipt?',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when quoting the refund amount right now.',
            recommendedEn: 'After ¥15,000 in charges, we will refund ¥25,000 to you.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn: 'Can you issue an itemized settlement receipt along with the ¥25,000 refund?',
        choices: {
          'hk8c2-keigo': {
            textEn:
              'Yes, we will prepare your ¥25,000 refund and itemized receipt right away.',
            guestReplyEn: 'Thank you, please go ahead.',
          },
          'hk8c2-wrong-proc': {
            textEn:
              'We do not issue refund receipts—only verbal confirmation.',
            guestReplyEn:
              "Wait, there's no receipt? Can't you print one from the system?",
            mistakeExplanationEn:
              '[Cashier SOP Violation] Every refund settlement requires issuing a receipt in the PMS.',
            recommendedEn:
              'We will issue an itemized refund receipt right away.',
          },
          'hk8c2-baito': {
            textEn:
              'I will print the receipt part too, hang on a sec.',
            guestReplyEn: 'Okay... go ahead.',
            mistakeExplanationEn:
              '[Too Casual] "Receipt part" and "hang on a sec" lack hotel polish.',
            recommendedEn:
              'We will issue your itemized settlement receipt shortly.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Please process the ¥25,000 refund along with the itemized receipt.',
        pmsPromptHintEn:
          'Open PMS: Go to Cashier & Receipt, enter ¥25,000 Refund Amount, click Process Refund & Issue Refund Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the ¥25,000 refund, receipt, and farewell greeting...)',
        choices: {
          'hk8e-keigo': {
            textEn:
              'Here are ¥25,000 and your receipt. How was your stay? Thank you.',
            guestReplyEn:
              'The amount is exact! I had a wonderful stay here, thank you very much!',
          },
          'hk8e-baito': {
            textEn:
              "Here's the ¥25,000 back! Receipt part too, take care!",
            guestReplyEn: 'Yes, got it. Thank you.',
            mistakeExplanationEn:
              '[Too Informal] Overly casual tone and omits asking about the guest\'s stay.',
            recommendedEn:
              'Here are your ¥25,000 refund and receipt. Please verify the amount.',
          },
          'hk8e-direction': {
            textEn: 'I have received ¥25,000 from you. Have a safe trip home.',
            guestReplyEn: 'Wait, the ¥25,000 is being refunded to me, right...?',
            mistakeExplanationEn:
              '[Reversed Transaction] The hotel is refunding ¥25,000 to the guest, not collecting it.',
            recommendedEn: 'Here is your ¥25,000 refund and itemized receipt. How was your stay?',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Deducted from your deposit',
        contextEn: 'Calculating usage deductions from the security deposit',
      },
      {
        phraseEn: 'We will refund the remaining balance.',
        contextEn: 'Refunding the remaining deposit balance at check-out',
      },
    ],
  },

  'scn-hakuba-checkout-full-refund': {
    titleEn: 'Check-Out: Full Deposit Refund ¥40,000 (No Extras)',
    memoSummaryEn:
      'Guest has a ¥40,000 Deposit and NO incidental charges (Extras ¥0). Refund ¥40,000 in full via Refund in Cashier & issue receipt.',
    roomPlanLabelEn: 'Classic Twin',
    resRoomPlanLabelsEn: ['Classic Twin (Deposit ¥40,000)'],
    resNotesEn: ['No extra room charges · Full refund ¥40,000'],
    extrasEn: ['Full Deposit Refund (Extras ¥0)'],
    steps: {
      'step-1': {
        guestLineEn:
          "Good morning. I'm {guest_name} from Room 603, checking out. I did not use any paid extra services during my stay.",
        choices: {
          'hk9-keigo': {
            textEn: 'Good morning. May I take your room key, please?',
            guestReplyEn: 'Yes, here is the key. So what happens to my deposit?',
          },
          'hk9-baito': {
            textEn: 'Let me grab that key real quick!',
            guestReplyEn: 'Oh okay... so what happens to my deposit?',
            mistakeExplanationEn:
              '[Too Casual] "Grab that key real quick" sounds unprofessional at a hotel front desk.',
            recommendedEn: 'Good morning. May I take your room key, please?',
          },
          'hk9-direction': {
            textEn: 'I myself will return the room key to you.',
            guestReplyEn: 'Wait, I\'m the one handing over the key.',
            mistakeExplanationEn:
              '[Reversed Direction] At check-out, staff receive the room key from the guest.',
            recommendedEn: 'Good morning. I will take your room key and verify any extra charges.',
          },
        },
      },
      'step-open-2': {
        guestLineEn: 'Here is the key. So how does my security deposit work?',
        choices: {
          'hk9o2-keigo': {
            textEn:
              'Did you use the minibar or extras? Let me check your folio right now.',
            guestReplyEn: 'No, I did not use the minibar at all.',
          },
          'hk9o2-baito': {
            textEn: "If you didn't buy anything, I don't need to check!",
            guestReplyEn: "Wait, you don't need to check the system first?",
            mistakeExplanationEn:
              '[Skipping Verification] Never assume zero extras without checking the PMS folio.',
            recommendedEn:
              'Did you use the minibar or extras? Let me check your folio right now.',
          },
          'hk9o2-sonkeigo': {
            textEn: 'Did I not forbid myself from using the minibar?',
            guestReplyEn: "Um... I didn't use it.",
            mistakeExplanationEn:
              '[Wrong Subject] Politely ask the guest whether there were any minibar or incidental charges.',
            recommendedEn: 'Could you confirm there were no minibar charges?',
          },
        },
      },
      'step-calc': {
        guestLineEn:
          'With zero extra charges, how much of my two-night deposit will be refunded to me?',
        choices: {
          'hk9c-keigo': {
            textEn: 'With zero extras, we will refund your full ¥40,000 deposit.',
            guestReplyEn: 'The full ¥40,000! That is a relief.',
          },
          'hk9c-math': {
            textEn: 'After deducting an admin fee, your refund comes to ¥20,000.',
            guestReplyEn:
              "Wait, an admin fee?! If I didn't spend anything, shouldn't the full ¥40,000 come back?",
            mistakeExplanationEn:
              '[Deposit SOP Error] When there are zero extra charges (¥0), the ¥40,000 deposit MUST be refunded 100% in full with zero deductions!',
            recommendedEn:
              'With zero extras, we will refund your full ¥40,000 deposit.',
          },
          'hk9c-time-baito': {
            textEn: 'The full refund becomes ¥40,000—was that okay earlier?',
            guestReplyEn: 'Yes, please process ¥40,000.',
            mistakeExplanationEn:
              '[Tense Error] Avoid past-tense phrasing when confirming a current full refund.',
            recommendedEn: 'With no extra charges, we will refund the full ¥40,000.',
          },
        },
      },
      'step-calc-2': {
        guestLineEn:
          'The full ¥40,000! Can you refund it now and print a receipt?',
        choices: {
          'hk9c2-keigo': {
            textEn:
              'Yes, I will process the full refund and issue an itemized receipt now.',
            guestReplyEn: 'Please go ahead!',
          },
          'hk9c2-wrong': {
            textEn:
              'Per hotel policy, we never issue receipts for full deposit refunds.',
            guestReplyEn:
              'Wait, I get zero proof of my refund? That is a problem!',
            mistakeExplanationEn:
              '[Receipt SOP Violation] Every refund transaction requires issuing a refund receipt in the PMS.',
            recommendedEn:
              'We will process the refund and issue your itemized receipt right now.',
          },
          'hk9c2-baito': {
            textEn: 'The refund part might take a bit—mind waiting around?',
            guestReplyEn: "Um, I'm actually in a bit of a hurry...",
            mistakeExplanationEn:
              '[Too Casual & Slow] Avoid delaying the guest unnecessarily; process the refund and receipt right away.',
            recommendedEn:
              'I will process the full refund and issue your receipt right now.',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Please process the full ¥40,000 refund and issue the receipt.',
        pmsPromptHintEn:
          'Open PMS: Go to Cashier & Receipt, enter ¥40,000 Refund Amount, click Process Refund & Issue Refund Receipt.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the ¥40,000 full refund, receipt, and farewell...)',
        choices: {
          'hk9e-keigo': {
            textEn:
              'Here is your ¥40,000 refund and receipt. We wish you a safe journey home.',
            guestReplyEn:
              'The Hakuba views and Onsen were incredible! Thank you so much for your hospitality!',
          },
          'hk9e-baito': {
            textEn: "Here's the ¥40,000 back! Thanks for shopping with us!",
            guestReplyEn: 'Yes, I got it. Thanks.',
            mistakeExplanationEn:
              '[Terminology Error] Never say "shopping with us" to a hotel guest; use "staying with us."',
            recommendedEn:
              'Here is your ¥40,000. We look forward to welcoming you again.',
          },
          'hk9e-direction': {
            textEn: 'I have received ¥40,000 and eagerly await my next visit.',
            guestReplyEn: 'Um... the ¥40,000 is being refunded to me, right?',
            mistakeExplanationEn:
              '[Reversed Direction & Subject] Return the ¥40,000 refund and politely welcome the guest back in the future.',
            recommendedEn: 'Here is your full ¥40,000 refund and receipt. Have a safe trip home.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Refunded in full (100%)',
        contextEn: 'Full deposit refund with no deductions',
      },
      {
        phraseEn: 'No additional room charges (¥0)',
        contextEn: 'Confirming a clean check-out folio with zero extra charges',
      },
    ],
  },

  'scn-hakuba-luggage-transport': {
    titleEn: 'Concierge: Luggage Storage & Hakuba Station Shuttle Info',
    memoSummaryEn:
      'Guest requests luggage storage after check-out and shuttle bus info to Hakuba Station. Verify Passport in ID Verification, click "Store Luggage" in Reservations, & explain shuttle departs every 30 min from front entrance right side.',
    resRoomPlanLabelsEn: ['Twin Bedroom'],
    resNotesEn: [
      'Checked-out · Requests Luggage Storage & Hakuba Station Shuttle Bus info',
    ],
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me, I'd like to stroll around Hakuba Village before my afternoon train. Could I store my suitcase and ask where the shuttle bus stop to Hakuba Station is?",
        choices: {
          'hk10-keigo': {
            textEn:
              'Certainly, we are glad to store your luggage free at the desk.',
            guestReplyEn: 'Free storage is so helpful!',
          },
          'hk10-wrong-proc': {
            textEn:
              'We cannot store bags after check-out; please use a station locker.',
            guestReplyEn:
              'Wait, the hotel cannot hold my luggage at all? My suitcase is huge...',
            mistakeExplanationEn:
              '[Hospitality SOP Violation] The hotel provides complimentary luggage storage for guests checking out the same day! Log it in the PMS.',
            recommendedEn:
              'Even after check-out, we gladly keep your luggage safely stored at the front desk.',
          },
          'hk10-sonkeigo': {
            textEn: 'You hold onto my bags while I myself guide you around!',
            guestReplyEn:
              'Wait, that phrasing sounds strange... could you still help me?',
            mistakeExplanationEn:
              '[Reversed Subject] Staff store the guest luggage at the desk politely.',
            recommendedEn:
              'Certainly, we are glad to store your luggage free at the desk.',
          },
        },
      },
      'step-open-2': {
        guestLineEn:
          'Free storage helps a lot! Where is the Hakuba Station shuttle stop?',
        choices: {
          'hk10o2-keigo': {
            textEn:
              'Outside main entrance right, every 30 minutes. May I check your ID?',
            guestReplyEn:
              'Oh, right outside the hotel! Here is my passport.',
          },
          'hk10o2-wrong': {
            textEn:
              'Shuttles run hourly from the back exit; no ID check needed.',
            guestReplyEn:
              'Wait, is it really fine not to log my luggage at all?',
            mistakeExplanationEn:
              '[Wrong Info & SOP] Shuttles depart every 30 minutes from the right of the main entrance, and luggage storage requires ID verification in the PMS.',
            recommendedEn:
              'Outside main entrance right, every 30 minutes. May I check your ID?',
          },
          'hk10o2-baito': {
            textEn: 'Just outside the door! Can I see that passport part too?',
            guestReplyEn:
              'Sure... here is my passport. Is it to the right outside?',
            mistakeExplanationEn:
              '[Too Casual & Missing Details] Mention the right side of the main entrance and the 30-minute shuttle schedule.',
            recommendedEn:
              'Outside the main entrance to the right, every 30 minutes. May I check your ID?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Here is my passport. I will be back to pick it up around 15:00, thank you!',
        pmsPromptHintEn:
          'Open PMS: Verify Passport in ID Verification, then click Store Luggage on the guest reservation in Reservations.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for passport return and luggage claim ticket...)',
        choices: {
          'hk10e-keigo': {
            textEn:
              'Here are your passport and your luggage claim ticket back.',
            guestReplyEn: 'Yes, I have them!',
          },
          'hk10e-baito': {
            textEn: 'Here goes the passport and claim part—try not to lose it!',
            guestReplyEn: "Okay... I'll be careful with it.",
            mistakeExplanationEn:
              '[Too Casual] "Here goes the claim part" is unprofessional at a hotel concierge desk.',
            recommendedEn:
              'Here are your passport and your luggage claim ticket.',
          },
          'hk10e-direction': {
            textEn: 'I took your claim ticket and will keep it carefully myself.',
            guestReplyEn: 'Wait, aren\'t I supposed to keep the claim ticket?',
            mistakeExplanationEn:
              '[Reversed Direction] Hand the luggage claim ticket to the guest so they can pick up their luggage.',
            recommendedEn: 'Here is your passport back and your luggage claim ticket.',
          },
        },
      },
      'step-close-2': {
        guestLineEn:
          'When I return at 15:00, what should I show to collect my bag?',
        choices: {
          'hk10e2-keigo': {
            textEn:
              'Please show this claim ticket upon return. Enjoy exploring Hakuba!',
            guestReplyEn:
              "Walking bag-free is awesome! See you at 15:00, thank you!",
          },
          'hk10e2-baito': {
            textEn: "I'll remember your face, so no ticket needed! Have fun!",
            guestReplyEn:
              'Wait, what if another staff member is here without a ticket...?',
            mistakeExplanationEn:
              '[SOP Violation & Too Casual] Always ask the guest to present the claim ticket upon pickup rather than relying on memory.',
            recommendedEn:
              'Please present this claim ticket when you return at 15:00.',
          },
          'hk10e2-sonkeigo': {
            textEn:
              'At 15:00 I myself shall return here, so please wait for me.',
            guestReplyEn:
              "Wait, I'm the one coming back, right...? Thank you.",
            mistakeExplanationEn:
              '[Reversed Subject] The guest returns at 15:00 to claim their luggage, not the staff member.',
            recommendedEn:
              'Please show this claim ticket when you return. We look forward to seeing you.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'Here is your luggage claim ticket.',
        contextEn: 'Handing over a temporary luggage claim ticket',
      },
      {
        phraseEn: 'Step out the main entrance and turn right for the shuttle stop.',
        contextEn: 'Directions to the Hakuba Station shuttle bus stop',
      },
    ],
  },

  'scn-hakuba-onsen-facility': {
    titleEn: 'Service: Onsen Rules & 1F Ski Locker Key Fix',
    memoSummaryEn:
      'Guest asks about 2F Onsen towel rules & reports key card failed to open 1F Ski Locker. Verify ID in ID Verification & Reissue Key for Room 401 in Room Rack.',
    resNotesEn: [
      'Room 401 · Key card not opening 1F Ski Locker & Onsen towel inquiry',
    ],
    steps: {
      'step-1': {
        guestLineEn:
          "Excuse me, I'm {guest_name} in Room 401. I'm heading to the 2F Onsen—are towels provided in the changing room? Also, my key card won't open my 1F ski locker.",
        choices: {
          'hk11-keigo': {
            textEn:
              'We apologize for the trouble. Please bring towels from your room to 2F Onsen.',
            guestReplyEn: 'Oh, I see—bring towels from the room!',
          },
          'hk11-wrong-proc': {
            textEn:
              'Plenty of towels are at the Onsen; wait until tomorrow for the locker.',
            guestReplyEn:
              'Wait, I need my skis right now... and are there really towels at the Onsen?',
            mistakeExplanationEn:
              '[Wrong Info & Poor SOP] At ALPS HOTEL HAKUBA, guests must bring towels from their room to the 2F Onsen, and key issues must be handled right away!',
            recommendedEn:
              'Please bring towels from your room for the Onsen; we will fix your key right away.',
          },
          'hk11-time-baito': {
            textEn: 'So towels are brought from your room—was that okay earlier?',
            guestReplyEn: 'Sure... and what about the ski locker key?',
            mistakeExplanationEn:
              '[Missing Apology & Tense] Apologize for the locker inconvenience first and avoid past-tense phrasing.',
            recommendedEn: 'We apologize for the trouble. Please bring towels from your room to the 2F Onsen.',
          },
        },
      },
      'step-open-2': {
        guestLineEn:
          "Got it, I'll bring room towels. What about my locked 1F ski locker?",
        choices: {
          'hk11o2-keigo': {
            textEn:
              'We will reissue your key right away—may I check your photo ID?',
            guestReplyEn: 'Here is my license—please reissue the key card.',
          },
          'hk11o2-wrong': {
            textEn: 'No ID needed—I will just lend you our staff master key.',
            guestReplyEn:
              "Wait, isn't lending out a master key without checking ID risky?",
            mistakeExplanationEn:
              '[Security Violation] Never hand out a staff master key or skip ID verification when reissuing room keys.',
            recommendedEn:
              'May I verify your photo ID so we can reissue a synced room key?',
          },
          'hk11o2-baito': {
            textEn:
              "Hand over that license part and it'll probably fix itself.",
            guestReplyEn:
              'Um, "probably fix itself"? Please make sure it actually works.',
            mistakeExplanationEn:
              '[Too Casual & Uncertain] Avoid vague guesses; politely ask for photo ID to reissue the key.',
            recommendedEn:
              'We will reissue your key right away—may I check your photo ID?',
          },
        },
      },
      'step-2': {
        guestLineEn:
          'Here is my license. Please reissue the key card so it opens the 1F locker too.',
        pmsPromptHintEn:
          'Open PMS: Verify driver license in ID Verification, then go to Room Rack and click Room 401 -> Reissue Key.',
      },
      'step-3': {
        guestLineEn:
          '(Waiting for the synced replacement key card and license return...)',
        choices: {
          'hk11e-keigo': {
            textEn:
              'Here are your license and synced key card; your old card is deactivated.',
            guestReplyEn:
              'That is reassuring! Great to know the old card is deactivated.',
          },
          'hk11e-wrong': {
            textEn:
              'Here is your new key—keep using your old card as a spare.',
            guestReplyEn:
              'Wait, the defective old card stays active too?',
            mistakeExplanationEn:
              '[Key SOP Error] Reissuing a key automatically deactivates the old card for guest security.',
            recommendedEn:
              'Here is your new key card. Your old card has been deactivated.',
          },
          'hk11e-baito': {
            textEn: 'Here is the new key part—this should open it!',
            guestReplyEn: 'Okay... what happens to my old card?',
            mistakeExplanationEn:
              '[Missing Info] Forgot to confirm that the previous card was deactivated and phrasing is too brief.',
            recommendedEn:
              'Here is your new key card. The previous card has been deactivated.',
          },
        },
      },
      'step-close-2': {
        guestLineEn:
          'That is a relief! By the way, what time does the Onsen close tonight?',
        choices: {
          'hk11e2-keigo': {
            textEn: 'The Onsen is open until 22:00. Please enjoy a relaxing soak!',
            guestReplyEn:
              'Thank you so much for fixing that right away! Off to the Onsen!',
          },
          'hk11e2-baito': {
            textEn: 'The Onsen part closes at 22:00, so watch the clock.',
            guestReplyEn: 'Okay... until 22:00 then.',
            mistakeExplanationEn:
              '[Too Casual] "Onsen part" and "watch the clock" sound abrupt.',
            recommendedEn:
              'The Onsen is open until 22:00. Please enjoy a relaxing soak.',
          },
          'hk11e2-sonkeigo': {
            textEn:
              'I myself shall soak peacefully in the 2F Onsen—go ahead without me.',
            guestReplyEn: 'Huh...? Well, thanks for the key.',
            mistakeExplanationEn:
              '[Reversed Subject] Wish the guest a relaxing Onsen bath, not yourself.',
            recommendedEn:
              'Please enjoy a relaxing soak in the 2nd-floor Onsen.',
          },
        },
      },
    },
    keyPhrases: [
      {
        phraseEn: 'We apologize for the trouble with your key access.',
        contextEn: 'Responding to a facility or locker key issue',
      },
      {
        phraseEn: 'Changing room (2F Onsen)',
        contextEn: 'Explaining towel policy in the Onsen changing room',
      },
    ],
  },
};

export function attachEnglishTranslations(
  scenarios: GuestScenario[]
): GuestScenario[] {
  return scenarios.map((scn) => {
    const bundle = SCENARIO_ENGLISH_TRANSLATIONS[scn.id];
    if (!bundle) return scn;

    return {
      ...scn,
      titleEn: bundle.titleEn,
      memoSummaryEn: bundle.memoSummaryEn ?? scn.memoSummaryEn,
      document: {
        ...scn.document,
        notesEn: bundle.docNotesEn ?? scn.document.notesEn,
        missingReasonEn: bundle.missingReasonEn ?? scn.document.missingReasonEn,
      },
      initialReservations: scn.initialReservations.map((res, idx) => ({
        ...res,
        roomPlanLabelEn: bundle.resRoomPlanLabelsEn?.[idx] ?? res.roomPlanLabelEn,
        noteEn: bundle.resNotesEn?.[idx] ?? res.noteEn,
        extras: res.extras.map((ex, eIdx) => ({
          ...ex,
          labelEn: bundle.extrasEn?.[eIdx] ?? ex.labelEn,
        })),
      })),
      pmsExpectations: {
        ...scn.pmsExpectations,
        roomPlanLabelEn: bundle.roomPlanLabelEn ?? scn.pmsExpectations.roomPlanLabelEn,
      },
      steps: scn.steps.map((step) => {
        const stepEn = bundle.steps[step.id];
        if (!stepEn) return step;
        return {
          ...step,
          guestLineEn: stepEn.guestLineEn,
          pmsPromptHintEn: stepEn.pmsPromptHintEn ?? step.pmsPromptHintEn,
          choices: step.choices?.map((ch) => {
            const cEn = stepEn.choices?.[ch.id];
            if (!cEn) return ch;
            return {
              ...ch,
              textEn: cEn.textEn,
              guestReplyEn: cEn.guestReplyEn ?? ch.guestReplyEn,
              mistakeExplanationEn: cEn.mistakeExplanationEn ?? ch.mistakeExplanationEn,
              recommendedEn: cEn.recommendedEn ?? ch.recommendedEn,
            };
          }),
        };
      }),
      keyPhrases: scn.keyPhrases.map((kp, idx) => ({
        ...kp,
        phraseEn: bundle.keyPhrases[idx]?.phraseEn ?? kp.phraseEn,
        contextEn: bundle.keyPhrases[idx]?.contextEn ?? kp.contextEn,
      })),
    };
  });
}
