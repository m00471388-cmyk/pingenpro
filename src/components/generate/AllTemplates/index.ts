export type { PinTemplateProps } from "./types";

import {
  // Blog Post (1-16)
  ClassicBlogPin, NewspaperPin, TornPaperPin, SidebarPin, BookmarkPin,
  BlogHeroPin, ArticleCardPin, ReadingListPin, FeaturedPostPin,
  EditorialSpreadPin, CleanBlogPin, ModernArticlePin, TypewriterBlogPin,
  JournalEntryPin, BlogSpotlightPin, MagazineStylePin,
  // How-To (17-32)
  StepGuidePin, InfographicPin, BlueprintPin, HowToStepsPin,
  NumberedGuidePin, ProcessFlowPin, DIYCardPin, InstructionCardPin,
  MethodPin, ActionGuidePin, SkillBuilderPin, HowToChecklistPin,
  MiniTutorialPin, QuickGuidePin, HandsOnGuidePin, ChalkboardPin,
  // Listicle (33-48)
  ListiclePin, ChecklistPin, StackedCardsPin, TopTenListPin,
  BulletListPin, RankedListPin, IconListPin, GridListPin,
  NumberedCardsPin, PicksListPin, RoundupListPin, CuratedListPin,
  EssentialsListPin, MustHaveListPin, CountdownListPin, OutlinePin,
  // Affiliate (49-64)
  MinimalCardPin, RibbonBannerPin, SpotlightPin, ProductShowcasePin,
  DealCardPin, PriceTagPin, BestPickPin, ShopNowPin,
  ProductReviewPin, TopPickPin, BuyGuidePin, DiscountBannerPin,
  AffiliateHeroPin, PromoCardPin, ValuePickPin,
  // Quote (65-76) -- note: only 15 affiliate so shift
  QuotePinTemplate,
  BoldTypographyPin, WatercolorPin, InspirationQuotePin,
  MotivationalCardPin, WisdomQuotePin, SpeechBubblePin,
  TypeQuotePin, ScriptQuotePin, DarkQuotePin,
  GradientQuotePin, FramedQuotePin, PoemCardPin,
  PastelDreamPin, BrutalistPin,
  // Review (80-90)
  ExecutivePin, FramedElegancePin, DarkLuxePin, StarRatingPin,
  ProsConsPin, VerdictCardPin, RatingBarPin, ExpertReviewPin,
  UserReviewPin, ScoreCardPin, TestResultPin,
  // Comparison (91-95) -- includes compact/detailed + comparison pins
  CompactReviewPin, DetailedReviewPin,
  TwoColumnPin, DecisionCardPin, GeometricPin,
  // Tutorial (96-107)
  TimelinePin, CollagePin, StepByStepPin, VideoTutorialPin,
  LessonCardPin, CoursePin, SkillCardPin, LearnHowPin,
  GuidedStepsPin, MasterClassPin, TrainingCardPin, WorkshopPin,
  // Freebie/Bonus (108-125+)
  DemoCardPin, PracticePin, PolaroidPin,
  GradientMeshPin, NeonGlowPin, GlassmorphPin,
  FreeDownloadPin, GiveawayCardPin, FreeResourcePin,
  TemplateOfferPin, FreebieAlertPin, DownloadNowPin,
  FreeGuidePin, BonusContentPin, FreeToolPin,
  OpenAccessPin, NoChargePin, GiftCardPin,
  OverlayGradientPin, RetroBadgePin, LuxeGoldPin,
  StoryCardPin, VaporwavePin,
} from "./AllTemplates";

import type { ComponentType } from "react";
import type { PinTemplateProps } from "./types";

export const templates: Record<number, ComponentType<PinTemplateProps>> = {
  // Blog Post (1-16)
  1: ClassicBlogPin, 2: NewspaperPin, 3: TornPaperPin, 4: SidebarPin,
  5: BookmarkPin, 6: BlogHeroPin, 7: ArticleCardPin, 8: ReadingListPin,
  9: FeaturedPostPin, 10: EditorialSpreadPin, 11: CleanBlogPin, 12: ModernArticlePin,
  13: TypewriterBlogPin, 14: JournalEntryPin, 15: BlogSpotlightPin, 16: MagazineStylePin,
  // How-To (17-32)
  17: StepGuidePin, 18: InfographicPin, 19: BlueprintPin, 20: HowToStepsPin,
  21: NumberedGuidePin, 22: ProcessFlowPin, 23: DIYCardPin, 24: InstructionCardPin,
  25: MethodPin, 26: ActionGuidePin, 27: SkillBuilderPin, 28: HowToChecklistPin,
  29: MiniTutorialPin, 30: QuickGuidePin, 31: HandsOnGuidePin, 32: ChalkboardPin,
  // Listicle (33-48)
  33: ListiclePin, 34: ChecklistPin, 35: StackedCardsPin, 36: TopTenListPin,
  37: BulletListPin, 38: RankedListPin, 39: IconListPin, 40: GridListPin,
  41: NumberedCardsPin, 42: PicksListPin, 43: RoundupListPin, 44: CuratedListPin,
  45: EssentialsListPin, 46: MustHaveListPin, 47: CountdownListPin, 48: OutlinePin,
  // Affiliate (49-63)
  49: MinimalCardPin, 50: RibbonBannerPin, 51: SpotlightPin, 52: ProductShowcasePin,
  53: DealCardPin, 54: PriceTagPin, 55: BestPickPin, 56: ShopNowPin,
  57: ProductReviewPin, 58: TopPickPin, 59: BuyGuidePin, 60: DiscountBannerPin,
  61: AffiliateHeroPin, 62: PromoCardPin, 63: ValuePickPin,
  // Quote (64-78)
  64: QuotePinTemplate, 65: BoldTypographyPin, 66: WatercolorPin,
  67: InspirationQuotePin, 68: MotivationalCardPin, 69: WisdomQuotePin,
  70: SpeechBubblePin, 71: TypeQuotePin, 72: ScriptQuotePin,
  73: DarkQuotePin, 74: GradientQuotePin, 75: FramedQuotePin,
  76: PoemCardPin, 77: PastelDreamPin, 78: BrutalistPin,
  // Review (79-89)
  79: ExecutivePin, 80: FramedElegancePin, 81: DarkLuxePin, 82: StarRatingPin,
  83: ProsConsPin, 84: VerdictCardPin, 85: RatingBarPin, 86: ExpertReviewPin,
  87: UserReviewPin, 88: ScoreCardPin, 89: TestResultPin,
  // Comparison (90-94)
  90: CompactReviewPin, 91: DetailedReviewPin,
  92: TwoColumnPin, 93: DecisionCardPin, 94: GeometricPin,
  // Tutorial (95-106)
  95: TimelinePin, 96: CollagePin, 97: StepByStepPin, 98: VideoTutorialPin,
  99: LessonCardPin, 100: CoursePin, 101: SkillCardPin, 102: LearnHowPin,
  103: GuidedStepsPin, 104: MasterClassPin, 105: TrainingCardPin, 106: WorkshopPin,
  // Freebie/Bonus (107-128)
  107: DemoCardPin, 108: PracticePin, 109: PolaroidPin,
  110: GradientMeshPin, 111: NeonGlowPin, 112: GlassmorphPin,
  113: FreeDownloadPin, 114: GiveawayCardPin, 115: FreeResourcePin,
  116: TemplateOfferPin, 117: FreebieAlertPin, 118: DownloadNowPin,
  119: FreeGuidePin, 120: BonusContentPin, 121: FreeToolPin,
  122: OpenAccessPin, 123: NoChargePin, 124: GiftCardPin,
  125: OverlayGradientPin, 126: RetroBadgePin, 127: LuxeGoldPin,
  128: StoryCardPin, 129: VaporwavePin,
};

export const TEMPLATE_COUNT = Object.keys(templates).length;
