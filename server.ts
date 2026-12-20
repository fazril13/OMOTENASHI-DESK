import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { sanitizeGeneratedScenarios } from './src/data/aiSanitizer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

const SHIFT_SCENARIO_SCHEMA = {
  type: 'object',
  properties: {
    scenarios: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          titleJa: { type: 'string' },
          titleId: { type: 'string' },
          category: {
            type: 'string',
            enum: [
              'smooth_checkin',
              'anomaly_checkin',
              'walkin',
              'forgot_id',
              'complaint',
              'checkout',
              'service_request',
            ],
          },
          serviceSubtype: {
            type: 'string',
            enum: [
              'none',
              'lost_key',
              'late_checkout',
              'company_receipt',
              'early_checkin',
              'stay_extension',
              'forgotten_item',
            ],
          },
          memoSummaryJa: { type: 'string' },
          memoSummaryId: { type: 'string' },
          guestName: { type: 'string' },
          guestNameRuby: { type: 'string' },
          archetype: {
            type: 'string',
            enum: [
              'salaryman',
              'foreign_tourist',
              'business_woman',
              'elderly_traveler',
            ],
          },
          preferredPayment: { type: 'string', enum: ['Cash', 'Card'] },
          cashTendered: { type: 'integer' },
          document: {
            type: 'object',
            properties: {
              docType: {
                type: 'string',
                enum: ['Passport', 'DriverLicense', 'ReservationSlip', 'None'],
              },
              holderName: { type: 'string' },
              holderNameRuby: { type: 'string' },
              documentNumber: { type: 'string' },
              nationality: { type: 'string' },
              expiryDate: { type: 'string' },
              missingReasonJa: { type: 'string' },
              missingReasonId: { type: 'string' },
              notesJa: { type: 'string' },
              notes: { type: 'string' },
            },
            required: [
              'docType',
              'holderName',
              'documentNumber',
              'nationality',
              'expiryDate',
            ],
          },
          reservation: {
            type: 'object',
            properties: {
              bookingCode: { type: 'string' },
              guestName: { type: 'string' },
              roomType: { type: 'string', enum: ['Single', 'Double'] },
              smoking: { type: 'string', enum: ['禁煙', '喫煙'] },
              nights: { type: 'integer' },
              highFloorRequested: { type: 'boolean' },
              quietRequested: { type: 'boolean' },
              prepaid: { type: 'boolean' },
              extraLabelJa: { type: 'string' },
              extraLabelId: { type: 'string' },
              extraAmount: { type: 'integer' },
              hasDuplicate: { type: 'boolean' },
              companyReceiptName: { type: 'string' },
              noteJa: { type: 'string' },
              note: { type: 'string' },
            },
            required: [
              'bookingCode',
              'guestName',
              'roomType',
              'smoking',
              'nights',
              'highFloorRequested',
              'quietRequested',
              'prepaid',
            ],
          },
          expectedDiscrepancy: {
            type: 'string',
            enum: ['NONE', 'NAME_TYPO', 'DOUBLE_BOOKING', 'NO_ID', 'EXPIRED_ID'],
          },
          openingGuestLineJa: { type: 'string' },
          openingGuestLineId: { type: 'string' },
          openingChoices: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                textJa: { type: 'string' },
                textId: { type: 'string' },
                isCorrect: { type: 'boolean' },
                quality: {
                  type: 'string',
                  enum: [
                    'keigo',
                    'baito_keigo',
                    'sonkeigo_kenjougo',
                    'basic_teineigo',
                    'wrong_procedure',
                  ],
                },
                guestReplyJa: { type: 'string' },
                guestReplyId: { type: 'string' },
                mistakeExplanationJa: { type: 'string' },
                mistakeExplanationId: { type: 'string' },
                recommendedJa: { type: 'string' },
                recommendedId: { type: 'string' },
              },
              required: [
                'textJa',
                'textId',
                'isCorrect',
                'quality',
                'guestReplyJa',
                'guestReplyId',
              ],
            },
          },
          openingFollowUp: {
            type: 'object',
            properties: {
              guestLineJa: { type: 'string' },
              guestLineId: { type: 'string' },
              choices: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    textJa: { type: 'string' },
                    textId: { type: 'string' },
                    isCorrect: { type: 'boolean' },
                    quality: {
                      type: 'string',
                      enum: [
                        'keigo',
                        'baito_keigo',
                        'sonkeigo_kenjougo',
                        'basic_teineigo',
                        'wrong_procedure',
                      ],
                    },
                    guestReplyJa: { type: 'string' },
                    guestReplyId: { type: 'string' },
                    mistakeExplanationJa: { type: 'string' },
                    mistakeExplanationId: { type: 'string' },
                    recommendedJa: { type: 'string' },
                    recommendedId: { type: 'string' },
                  },
                  required: [
                    'textJa',
                    'textId',
                    'isCorrect',
                    'quality',
                    'guestReplyJa',
                    'guestReplyId',
                  ],
                },
              },
            },
            required: ['guestLineJa', 'guestLineId', 'choices'],
          },
          calculationStep: {
            type: 'object',
            properties: {
              guestQuestionJa: { type: 'string' },
              guestQuestionId: { type: 'string' },
              choices: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    textJa: { type: 'string' },
                    textId: { type: 'string' },
                    isCorrect: { type: 'boolean' },
                    quality: {
                      type: 'string',
                      enum: [
                        'keigo',
                        'baito_keigo',
                        'sonkeigo_kenjougo',
                        'basic_teineigo',
                        'wrong_procedure',
                      ],
                    },
                    guestReplyJa: { type: 'string' },
                    guestReplyId: { type: 'string' },
                    mistakeExplanationJa: { type: 'string' },
                    mistakeExplanationId: { type: 'string' },
                    recommendedJa: { type: 'string' },
                    recommendedId: { type: 'string' },
                  },
                  required: [
                    'textJa',
                    'textId',
                    'isCorrect',
                    'quality',
                    'guestReplyJa',
                    'guestReplyId',
                  ],
                },
              },
            },
            required: ['guestQuestionJa', 'guestQuestionId', 'choices'],
          },
          calculationFollowUp: {
            type: 'object',
            properties: {
              guestLineJa: { type: 'string' },
              guestLineId: { type: 'string' },
              choices: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    textJa: { type: 'string' },
                    textId: { type: 'string' },
                    isCorrect: { type: 'boolean' },
                    quality: {
                      type: 'string',
                      enum: [
                        'keigo',
                        'baito_keigo',
                        'sonkeigo_kenjougo',
                        'basic_teineigo',
                        'wrong_procedure',
                      ],
                    },
                    guestReplyJa: { type: 'string' },
                    guestReplyId: { type: 'string' },
                    mistakeExplanationJa: { type: 'string' },
                    mistakeExplanationId: { type: 'string' },
                    recommendedJa: { type: 'string' },
                    recommendedId: { type: 'string' },
                  },
                  required: [
                    'textJa',
                    'textId',
                    'isCorrect',
                    'quality',
                    'guestReplyJa',
                    'guestReplyId',
                  ],
                },
              },
            },
            required: ['guestLineJa', 'guestLineId', 'choices'],
          },
          pmsStepLineJa: { type: 'string' },
          pmsStepLineId: { type: 'string' },
                pmsPromptHintJa: { type: 'string' },
          pmsPromptHintId: { type: 'string' },
          closingGuestLineJa: { type: 'string' },
          closingGuestLineId: { type: 'string' },
          closingChoices: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                textJa: { type: 'string' },
                textId: { type: 'string' },
                isCorrect: { type: 'boolean' },
                quality: {
                  type: 'string',
                  enum: [
                    'keigo',
                    'baito_keigo',
                    'sonkeigo_kenjougo',
                    'basic_teineigo',
                    'wrong_procedure',
                  ],
                },
                guestReplyJa: { type: 'string' },
                guestReplyId: { type: 'string' },
                mistakeExplanationJa: { type: 'string' },
                mistakeExplanationId: { type: 'string' },
                recommendedJa: { type: 'string' },
                recommendedId: { type: 'string' },
              },
              required: [
                'textJa',
                'textId',
                'isCorrect',
                'quality',
                'guestReplyJa',
                'guestReplyId',
              ],
            },
          },
          closingFollowUp: {
            type: 'object',
            properties: {
              guestLineJa: { type: 'string' },
              guestLineId: { type: 'string' },
              choices: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    textJa: { type: 'string' },
                    textId: { type: 'string' },
                    isCorrect: { type: 'boolean' },
                    quality: {
                      type: 'string',
                      enum: [
                        'keigo',
                        'baito_keigo',
                        'sonkeigo_kenjougo',
                        'basic_teineigo',
                        'wrong_procedure',
                      ],
                    },
                    guestReplyJa: { type: 'string' },
                    guestReplyId: { type: 'string' },
                    mistakeExplanationJa: { type: 'string' },
                    mistakeExplanationId: { type: 'string' },
                    recommendedJa: { type: 'string' },
                    recommendedId: { type: 'string' },
                  },
                  required: [
                    'textJa',
                    'textId',
                    'isCorrect',
                    'quality',
                    'guestReplyJa',
                    'guestReplyId',
                  ],
                },
              },
            },
            required: ['guestLineJa', 'guestLineId', 'choices'],
          },
          keyPhraseJa: { type: 'string' },
          keyPhraseId: { type: 'string' },
          keyPhraseContextJa: { type: 'string' },
          keyPhraseContextId: { type: 'string' },
        },
        required: [
          'id',
          'titleJa',
          'titleId',
          'category',
          'guestName',
          'archetype',
          'preferredPayment',
          'document',
          'reservation',
          'expectedDiscrepancy',
          'openingGuestLineJa',
          'openingGuestLineId',
          'openingChoices',
          'pmsStepLineJa',
          'pmsStepLineId',
          'pmsPromptHintId',
          'closingGuestLineJa',
          'closingGuestLineId',
          'closingChoices',
          'keyPhraseJa',
          'keyPhraseId',
          'keyPhraseContextId',
        ],
      },
    },
  },
  required: ['scenarios'],
};

const SHIFT_SCENARIO_SCHEMA_EN = {
  type: 'object',
  properties: {
    scenarios: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          titleEn: { type: 'string' },
          titleId: { type: 'string' },
          category: {
            type: 'string',
            enum: [
              'smooth_checkin',
              'anomaly_checkin',
              'walkin',
              'forgot_id',
              'complaint',
              'checkout',
              'service_request',
            ],
          },
          serviceSubtype: {
            type: 'string',
            enum: [
              'none',
              'lost_key',
              'late_checkout',
              'company_receipt',
              'early_checkin',
              'stay_extension',
              'forgotten_item',
            ],
          },
          memoSummaryEn: { type: 'string' },
          memoSummaryId: { type: 'string' },
          guestName: { type: 'string' },
          archetype: {
            type: 'string',
            enum: [
              'salaryman',
              'foreign_tourist',
              'business_woman',
              'elderly_traveler',
            ],
          },
          preferredPayment: { type: 'string', enum: ['Cash', 'Card'] },
          cashTendered: { type: 'integer' },
          document: {
            type: 'object',
            properties: {
              docType: {
                type: 'string',
                enum: ['Passport', 'DriverLicense', 'ReservationSlip', 'None'],
              },
              holderName: { type: 'string' },
              documentNumber: { type: 'string' },
              nationality: { type: 'string' },
              expiryDate: { type: 'string' },
              missingReasonEn: { type: 'string' },
              missingReasonId: { type: 'string' },
              notesEn: { type: 'string' },
              notes: { type: 'string' },
            },
            required: [
              'docType',
              'holderName',
              'documentNumber',
              'nationality',
              'expiryDate',
            ],
          },
          reservation: {
            type: 'object',
            properties: {
              bookingCode: { type: 'string' },
              guestName: { type: 'string' },
              roomType: { type: 'string', enum: ['Single', 'Double'] },
              smoking: {
                type: 'string',
                enum: ['Non-Smoking', 'Smoking', '禁煙', '喫煙'],
              },
              nights: { type: 'integer' },
              highFloorRequested: { type: 'boolean' },
              quietRequested: { type: 'boolean' },
              prepaid: { type: 'boolean' },
              extraLabelEn: { type: 'string' },
              extraLabelId: { type: 'string' },
              extraAmount: { type: 'integer' },
              hasDuplicate: { type: 'boolean' },
              companyReceiptName: { type: 'string' },
              noteEn: { type: 'string' },
              note: { type: 'string' },
            },
            required: [
              'bookingCode',
              'guestName',
              'roomType',
              'smoking',
              'nights',
              'highFloorRequested',
              'quietRequested',
              'prepaid',
            ],
          },
          expectedDiscrepancy: {
            type: 'string',
            enum: ['NONE', 'NAME_TYPO', 'DOUBLE_BOOKING', 'NO_ID', 'EXPIRED_ID'],
          },
          openingGuestLineEn: { type: 'string' },
          openingGuestLineId: { type: 'string' },
          openingChoices: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                textEn: { type: 'string' },
                textId: { type: 'string' },
                isCorrect: { type: 'boolean' },
                quality: {
                  type: 'string',
                  enum: [
                    'keigo',
                    'baito_keigo',
                    'sonkeigo_kenjougo',
                    'basic_teineigo',
                    'wrong_procedure',
                  ],
                },
                guestReplyEn: { type: 'string' },
                guestReplyId: { type: 'string' },
                mistakeExplanationEn: { type: 'string' },
                mistakeExplanationId: { type: 'string' },
                recommendedEn: { type: 'string' },
                recommendedId: { type: 'string' },
              },
              required: [
                'textEn',
                'textId',
                'isCorrect',
                'quality',
                'guestReplyEn',
                'guestReplyId',
              ],
            },
          },
          openingFollowUp: {
            type: 'object',
            properties: {
              guestLineEn: { type: 'string' },
              guestLineId: { type: 'string' },
              choices: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    textEn: { type: 'string' },
                    textId: { type: 'string' },
                    isCorrect: { type: 'boolean' },
                    quality: {
                      type: 'string',
                      enum: [
                        'keigo',
                        'baito_keigo',
                        'sonkeigo_kenjougo',
                        'basic_teineigo',
                        'wrong_procedure',
                      ],
                    },
                    guestReplyEn: { type: 'string' },
                    guestReplyId: { type: 'string' },
                    mistakeExplanationEn: { type: 'string' },
                    mistakeExplanationId: { type: 'string' },
                    recommendedEn: { type: 'string' },
                    recommendedId: { type: 'string' },
                  },
                  required: [
                    'textEn',
                    'textId',
                    'isCorrect',
                    'quality',
                    'guestReplyEn',
                    'guestReplyId',
                  ],
                },
              },
            },
            required: ['guestLineEn', 'guestLineId', 'choices'],
          },
          calculationStep: {
            type: 'object',
            properties: {
              guestQuestionEn: { type: 'string' },
              guestQuestionId: { type: 'string' },
              choices: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    textEn: { type: 'string' },
                    textId: { type: 'string' },
                    isCorrect: { type: 'boolean' },
                    quality: {
                      type: 'string',
                      enum: [
                        'keigo',
                        'baito_keigo',
                        'sonkeigo_kenjougo',
                        'basic_teineigo',
                        'wrong_procedure',
                      ],
                    },
                    guestReplyEn: { type: 'string' },
                    guestReplyId: { type: 'string' },
                    mistakeExplanationEn: { type: 'string' },
                    mistakeExplanationId: { type: 'string' },
                    recommendedEn: { type: 'string' },
                    recommendedId: { type: 'string' },
                  },
                  required: [
                    'textEn',
                    'textId',
                    'isCorrect',
                    'quality',
                    'guestReplyEn',
                    'guestReplyId',
                  ],
                },
              },
            },
            required: ['guestQuestionEn', 'guestQuestionId', 'choices'],
          },
          calculationFollowUp: {
            type: 'object',
            properties: {
              guestLineEn: { type: 'string' },
              guestLineId: { type: 'string' },
              choices: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    textEn: { type: 'string' },
                    textId: { type: 'string' },
                    isCorrect: { type: 'boolean' },
                    quality: {
                      type: 'string',
                      enum: [
                        'keigo',
                        'baito_keigo',
                        'sonkeigo_kenjougo',
                        'basic_teineigo',
                        'wrong_procedure',
                      ],
                    },
                    guestReplyEn: { type: 'string' },
                    guestReplyId: { type: 'string' },
                    mistakeExplanationEn: { type: 'string' },
                    mistakeExplanationId: { type: 'string' },
                    recommendedEn: { type: 'string' },
                    recommendedId: { type: 'string' },
                  },
                  required: [
                    'textEn',
                    'textId',
                    'isCorrect',
                    'quality',
                    'guestReplyEn',
                    'guestReplyId',
                  ],
                },
              },
            },
            required: ['guestLineEn', 'guestLineId', 'choices'],
          },
          pmsStepLineEn: { type: 'string' },
          pmsStepLineId: { type: 'string' },
          pmsPromptHintEn: { type: 'string' },
          pmsPromptHintId: { type: 'string' },
          closingGuestLineEn: { type: 'string' },
          closingGuestLineId: { type: 'string' },
          closingChoices: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                textEn: { type: 'string' },
                textId: { type: 'string' },
                isCorrect: { type: 'boolean' },
                quality: {
                  type: 'string',
                  enum: [
                    'keigo',
                    'baito_keigo',
                    'sonkeigo_kenjougo',
                    'basic_teineigo',
                    'wrong_procedure',
                  ],
                },
                guestReplyEn: { type: 'string' },
                guestReplyId: { type: 'string' },
                mistakeExplanationEn: { type: 'string' },
                mistakeExplanationId: { type: 'string' },
                recommendedEn: { type: 'string' },
                recommendedId: { type: 'string' },
              },
              required: [
                'textEn',
                'textId',
                'isCorrect',
                'quality',
                'guestReplyEn',
                'guestReplyId',
              ],
            },
          },
          closingFollowUp: {
            type: 'object',
            properties: {
              guestLineEn: { type: 'string' },
              guestLineId: { type: 'string' },
              choices: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    textEn: { type: 'string' },
                    textId: { type: 'string' },
                    isCorrect: { type: 'boolean' },
                    quality: {
                      type: 'string',
                      enum: [
                        'keigo',
                        'baito_keigo',
                        'sonkeigo_kenjougo',
                        'basic_teineigo',
                        'wrong_procedure',
                      ],
                    },
                    guestReplyEn: { type: 'string' },
                    guestReplyId: { type: 'string' },
                    mistakeExplanationEn: { type: 'string' },
                    mistakeExplanationId: { type: 'string' },
                    recommendedEn: { type: 'string' },
                    recommendedId: { type: 'string' },
                  },
                  required: [
                    'textEn',
                    'textId',
                    'isCorrect',
                    'quality',
                    'guestReplyEn',
                    'guestReplyId',
                  ],
                },
              },
            },
            required: ['guestLineEn', 'guestLineId', 'choices'],
          },
          keyPhraseEn: { type: 'string' },
          keyPhraseId: { type: 'string' },
          keyPhraseContextEn: { type: 'string' },
          keyPhraseContextId: { type: 'string' },
        },
        required: [
          'id',
          'titleEn',
          'titleId',
          'category',
          'guestName',
          'archetype',
          'preferredPayment',
          'document',
          'reservation',
          'expectedDiscrepancy',
          'openingGuestLineEn',
          'openingGuestLineId',
          'openingChoices',
          'pmsStepLineEn',
          'pmsStepLineId',
          'pmsPromptHintEn',
          'closingGuestLineEn',
          'closingGuestLineId',
          'closingChoices',
          'keyPhraseEn',
          'keyPhraseId',
          'keyPhraseContextEn',
        ],
      },
    },
  },
  required: ['scenarios'],
};

async function startServer() {
  const app = express();
  app.use(express.json());

  app.post('/api/generate-shift', async (req, res) => {
    const isOptionalBonus = req.body?.optional === true;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      if (isOptionalBonus) {
        return res.json({ scenarios: [], source: 'fallback' });
      }
      return res.status(503).json({
        error: 'GEMINI_API_KEY belum dikonfigurasi.',
        code: 'MISSING_API_KEY',
      });
    }

    const shiftDay = Number(req.body?.shiftDay || 1);
    const language: 'ja' | 'en' = req.body?.language === 'en' ? 'en' : 'ja';
    const rawCount = Number(req.body?.count);
    const targetCount =
      Number.isFinite(rawCount) && rawCount >= 1
        ? Math.min(6, Math.max(1, Math.floor(rawCount)))
        : 6;
    const previouslyUsedNames: string[] = Array.isArray(req.body?.previouslyUsedNames)
      ? req.body.previouslyUsedNames.slice(0, 30)
      : [];
    const previouslyUsedIssues: string[] = Array.isArray(req.body?.previouslyUsedIssues)
      ? req.body.previouslyUsedIssues.slice(0, 20)
      : [];

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const systemInstructionJa = [
        'You are the scenario director for ALPS HOTEL HAKUBA (アルプスホテル白馬), a Japanese mountain resort & business hotel front-desk simulator ("Omotenashi Desk") teaching practical Japanese hospitality Keigo to Indonesian learners.',
        `Generate exactly ${targetCount} diverse, fresh guest scenario${targetCount === 1 ? '' : 's'} for a shift covering varied situations such as: lost room key (service_request / lost_key), late check-out (service_request / late_checkout), company receipt request (checkout / company_receipt), room change due to smoke smell or noise (complaint), double booking check (anomaly_checkin), walk-in with high-floor/quiet constraints & cash payment (walkin), early check-in & luggage storage (service_request / early_checkin), foreign tourist passport verification under Ryokan Gyouhou (smooth_checkin), stay extension +1 night (service_request / stay_extension), or forgotten item inquiry (service_request / forgotten_item).`,
        'MICRO-TURN & 2-LINE LENGTH BUDGET RULE (CRITICAL): Break each guest encounter into 4 to 6 short sequential dialogue micro-turns (populate openingChoices + openingFollowUp, calculationStep + optional calculationFollowUp for cash/rate breakdowns, and closingChoices + closingFollowUp). EVERY choice.textJa MUST be concise enough to fit cleanly in 2 lines: strictly <= 38 Japanese characters EXCLUDING inline [...] furigana brackets!',
        'STAFF-LED TURN-TAKING RULE (CRITICAL): The Front Office Staff (player) is ALWAYS the active communicator who explains, calculates totals, hands over items, and closes. Guest openings (openingGuestLineJa) must state the request/need briefly WITHOUT quoting yen totals. Whenever payment is required (unpaid reservation, walk-in, checkout extras, late_checkout, stay_extension), you MUST populate calculationStep (and calculationFollowUp if paying cash with change) right before the PMS action using Single=9,800 JPY/night and Double=14,800 JPY/night: the guest asks for the total, and the 3 Staff choices announce the total (with 1 wrong_procedure miscalculation).',
        'CLOSING HANDOVER RULE (CRITICAL): NEVER let the guest thank first after PMS! closingGuestLineJa and closingGuestLineId MUST be a short neutral silent waiting status cue inside parentheses (e.g. "（ルームキーと領収書[りょうしゅうしょ]のお渡[わた]しを待[ま]っている…）" / "(Menunggu staf front desk menyerahkan kunci kamar & struk...)"), with ZERO thank-you phrases. Populate closingFollowUp for a brief follow-up question (like breakfast time or check-out time, zero thank-you in guestLineJa). The guest says thank you ONLY inside closingFollowUp.choices[].guestReplyJa AFTER the final Staff closing line.',
        'ANTI-REPETITION RULE: You MUST invent completely NEW guest names (mix of realistic Japanese names and international travelers), distinct personalities, and fresh hotel problems. NEVER reuse any name in previouslyUsedNames or repeat any exact scenario issue in previouslyUsedIssues.',
        'CRITICAL: Every Kanji compound must include inline furigana brackets directly after the Kanji with NO kana between the kanji and "[", e.g. "お願[ねが]い" or "予約[よやく]を確認[かくにん]いたします".',
        'PURE JAPANESE & ON-DEMAND INDONESIAN RULE (CRITICAL): Populate ALL ...Ja fields (memoSummaryJa, notesJa, missingReasonJa, noteJa, pmsPromptHintJa, mistakeExplanationJa, keyPhraseContextJa) in 100% natural Japanese (zero Indonesian or English prose), AND populate ALL ...Id fields in natural Bahasa Indonesia for on-demand ID translation.',
        'Each choice array MUST contain 3 polite-looking choices (NEVER blatantly rude or cartoonishly casual): 1) "keigo" (isCorrect: true — proper hotel Keigo with cushion words), 2) "baito_keigo" (isCorrect: false — e.g. 〜になります or 〜よろしかったでしょうか or 〜の方), and 3) "wrong_procedure" or "sonkeigo_kenjougo" (isCorrect: false — polite Japanese with a subtle hotel SOP mistake/miscalculation OR swapping humble Kenjougo and honorific Sonkeigo).',
        'EVERY SINGLE CHOICE (both isCorrect: true AND isCorrect: false) MUST include guestReplyJa and guestReplyId! For wrong choices, give a brief confused/clarifying Japanese guest reaction (with furigana) and natural Bahasa Indonesia translation.',
        'For every wrong choice (isCorrect: false), provide BOTH a pure Japanese mistakeExplanationJa AND a Bahasa Indonesia mistakeExplanationId explaining WHY it is unnatural/wrong in Japanese hotels (e.g. Baito Keigo, Sonkeigo/Kenjougo mix-up, miscalculation, or SOP violation).',
        'Keep smoking either "禁煙" or "喫煙", roomType either "Single" or "Double". Ensure highFloorRequested is false when smoking is "喫煙" and roomType is "Single". Never reveal specific room numbers aloud in Staff spoken dialogue.',
      ].join(' ');

      const systemInstructionEn = [
        'You are the scenario director for ALPS HOTEL HAKUBA, an international mountain resort & business hotel front-desk simulator teaching polished English hospitality communication to Indonesian learners.',
        `Generate exactly ${targetCount} diverse, fresh guest scenario${targetCount === 1 ? '' : 's'} for a shift covering varied situations such as: lost room key (service_request / lost_key), late check-out (service_request / late_checkout), company receipt request (checkout / company_receipt), room change due to smoke smell or noise (complaint), double booking check (anomaly_checkin), walk-in with high-floor/quiet constraints & cash payment (walkin), early check-in & luggage storage (service_request / early_checkin), foreign tourist passport verification under the Japanese Hotel Business Act (smooth_checkin), stay extension +1 night (service_request / stay_extension), or forgotten item inquiry (service_request / forgotten_item).`,
        'MICRO-TURN & 2-LINE LENGTH BUDGET RULE (CRITICAL): Break each guest encounter into 4 to 6 short sequential dialogue micro-turns (populate openingChoices + openingFollowUp, calculationStep + optional calculationFollowUp for cash/rate breakdowns, and closingChoices + closingFollowUp). EVERY choice.textEn MUST be concise enough to fit cleanly in 2 lines: strictly <= 16 words per choice!',
        'ENGLISH-ONLY DIALOGUE & LABELS RULE (CRITICAL): Write ALL ...En fields (titleEn, memoSummaryEn, notesEn, missingReasonEn, noteEn, extraLabelEn, pmsPromptHintEn, openingGuestLineEn, choices[].textEn, choices[].guestReplyEn, choices[].mistakeExplanationEn, choices[].recommendedEn, keyPhraseEn, keyPhraseContextEn) strictly in 100% natural English (ZERO Japanese characters, ZERO Indonesian words, NO furigana brackets, except optional canonical Japanese guest names like "Sato Kenji" or "平井 桃 (Hirai Momo)"). If companyReceiptName is used, provide an English company name such as "Sakura Shoji Co., Ltd.".',
        'STAFF-LED TURN-TAKING RULE (CRITICAL): The Front Office Staff (player) is ALWAYS the active communicator who explains, calculates totals, hands over items, and closes. Guest openings (openingGuestLineEn) must state the request/need briefly WITHOUT quoting yen totals. Whenever payment is required (unpaid reservation, walk-in, checkout extras, late_checkout, stay_extension), you MUST populate calculationStep (and calculationFollowUp if paying cash with change) right before the PMS action using Single=9,800 JPY/night and Double=14,800 JPY/night: the guest asks for the total, and the 3 Staff choices calculate and announce the total (with 1 wrong_procedure miscalculation).',
        'CLOSING HANDOVER RULE (CRITICAL): NEVER let the guest thank first after PMS! closingGuestLineEn and closingGuestLineId MUST be a short neutral silent waiting status cue inside parentheses (e.g. "(Waiting quietly for the front desk agent to hand over the key card and receipt...)" / "(Menunggu staf front desk menyerahkan kartu kunci & struk...)"), with ZERO thank-you phrases. Populate closingFollowUp for a brief follow-up question (like breakfast time or check-out time, zero thank-you in guestLineEn). The guest says thank you ONLY inside closingFollowUp.choices[].guestReplyEn AFTER the final Staff closing line.',
        'ANTI-REPETITION RULE: You MUST invent completely NEW guest names (mix of Japanese and international travelers), distinct personalities, and fresh hotel problems. NEVER reuse any name in previouslyUsedNames or repeat any exact scenario issue in previouslyUsedIssues.',
        'Provide natural Bahasa Indonesia translations in ALL ...Id fields (titleId, memoSummaryId, missingReasonId, extraLabelId, pmsPromptHintId, openingGuestLineId, choices[].textId, choices[].guestReplyId, choices[].mistakeExplanationId, choices[].recommendedId, keyPhraseId, keyPhraseContextId).',
        'Each choice array MUST contain 3 choices contrasting English hotel hospitality registers: 1) "keigo" (isCorrect: true — warm, polished hotel English with courteous framing), 2) "baito_keigo" (isCorrect: false — overly casual / slangy phrasing such as "sure thing", "lemme", "no worries dude", or "is that cool?"), and 3) "wrong_procedure" or "sonkeigo_kenjougo" (isCorrect: false — polite English with a subtle hotel SOP mistake/miscalculation OR overly stiff, archaic, or reversed-perspective phrasing).',
        'EVERY SINGLE CHOICE (both isCorrect: true AND isCorrect: false) MUST include guestReplyEn and guestReplyId! For wrong choices, give a brief confused/clarifying English guest reaction and natural Bahasa Indonesia translation.',
        'For every wrong choice (isCorrect: false), provide a 100% pure English explanation in mistakeExplanationEn AND a Bahasa Indonesia explanation in mistakeExplanationId explaining WHY it is unnatural/wrong in English hotel hospitality.',
        'Keep smoking either "Non-Smoking" or "Smoking", roomType either "Single" or "Double". Ensure highFloorRequested is false when smoking is "Smoking" and roomType is "Single". Never reveal specific room numbers aloud in Staff spoken dialogue.',
      ].join(' ');

      const promptLines = [
        `Generate ${targetCount} completely fresh, realistic hotel front-desk scenario${targetCount === 1 ? '' : 's'} in ${language === 'en' ? 'English hospitality mode' : 'Japanese hospitality mode'} for Shift Day ${shiftDay}.`,
        previouslyUsedNames.length > 0
          ? `DO NOT REUSE ANY OF THESE GUEST NAMES: ${previouslyUsedNames.join(', ')}.`
          : `Invent ${targetCount} distinct Japanese and international guest name${targetCount === 1 ? '' : 's'}.`,
        previouslyUsedIssues.length > 0
          ? `DO NOT REPEAT THESE RECENT ISSUES: ${previouslyUsedIssues.join('; ')}.`
          : 'Pick a diverse mix of check-in, walk-in, anomaly, complaint, service_request, and checkout scenarios.',
      ].join(' ');

      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: promptLines,
        system_instruction:
          language === 'en' ? systemInstructionEn : systemInstructionJa,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema:
            language === 'en' ? SHIFT_SCENARIO_SCHEMA_EN : SHIFT_SCENARIO_SCHEMA,
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        if (isOptionalBonus) {
          return res.json({ scenarios: [], source: 'fallback' });
        }
        return res.status(502).json({
          error: 'Respon AI kosong.',
          code: 'EMPTY_RESPONSE',
        });
      }

      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed.scenarios) || parsed.scenarios.length === 0) {
        if (isOptionalBonus) {
          return res.json({ scenarios: [], source: 'fallback' });
        }
        return res.status(502).json({
          error: 'Format skenario AI tidak valid.',
          code: 'INVALID_SCHEMA',
        });
      }

      const scenarios = sanitizeGeneratedScenarios(parsed.scenarios, language);
      return res.json({ scenarios, source: 'gemini' });
    } catch (err: any) {
      console.error('Gemini shift generation error:', err?.message || err);
      if (isOptionalBonus) {
        return res.json({ scenarios: [], source: 'fallback' });
      }
      return res.status(502).json({
        error: err?.message || 'Gagal menghubungi Gemini API.',
        code: 'GEMINI_ERROR',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Omotenashi Desk server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
