import type { Lang } from './types'
import { x } from './i18nExtra'
import { y } from './i18nMore'
import { z } from './i18nPro'
const d = {
  bn: { home:'হোম', how:'কীভাবে কাজ করে', about:'সম্পর্কে', demo:'প্রোটোটাইপ · ডেমো মোড',
    h1:'আপনার আঞ্চলিক ভাষা, এবার সবার বোধগম্য ভাষায়।', sub:'নোয়াখালী বা চট্টগ্রামের উপভাষায় একটি বাক্য লিখুন। আমরা উপভাষা, আবেগ, প্রমিত বাংলা অনুবাদ এবং আবেগ-সংরক্ষিত অনুবাদ দেখাব।',
    inputLabel:'আপনার বাক্য', ph:'এখানে নোয়াখালী বা চট্টগ্রামের উপভাষায় বাক্য লিখুন…', analyze:'বিশ্লেষণ করুন', clear:'মুছুন', examples:'উদাহরণ চেষ্টা করুন',
    empty:'বিশ্লেষণের আগে একটি বাক্য লিখুন।', emptyState:'বাক্য লিখে “বিশ্লেষণ করুন” চাপলে চারটি ধাপের ফলাফল এখানে দেখা যাবে।',
    s1:'উপভাষা শনাক্তকরণ', s2:'আবেগ শনাক্তকরণ', s3:'প্রমিত বাংলা অনুবাদ', s4:'আবেগ-সংরক্ষিত অনুবাদ', working:'প্রক্রিয়া চলছে…',
    conf:'ডেমো স্কোর', confNote:'এটি উদাহরণমূলক মান; প্রশিক্ষিত মডেলের পূর্বাভাস নয়।', copy:'কপি', copyAll:'সব কপি করুন', copied:'কপি হয়েছে',
    demoBanner:'এগুলো ডেমো ফলাফল। চূড়ান্ত এআই মডেল এখনো সংযুক্ত হয়নি।', history:'সাম্প্রতিক বিশ্লেষণ', noHist:'এখনো কোনো ইতিহাস নেই।', open:'খুলুন', del:'মুছুন',
    clearHist:'ইতিহাস মুছুন', sure:'নিশ্চিত?', yes:'হ্যাঁ, মুছুন', no:'বাতিল', fbTitle:'ফলাফল কি কাজে লেগেছে?', helpful:'কাজে লেগেছে', notHelpful:'কাজে লাগেনি',
    fbPh:'ঐচ্ছিক: সংক্ষিপ্ত মন্তব্য', fbSend:'মন্তব্য সংরক্ষণ করুন', fbDone:'আপনার মন্তব্য শুধু এই ব্রাউজারে সংরক্ষিত হয়েছে; কোনো সার্ভারে পাঠানো হয়নি।',
    howTitle:'চারটি ধাপ', how1:'বাক্যটি নোয়াখালী না চট্টগ্রামের উপভাষা, তা চিহ্নিত করা হয়।', how2:'ছয়টি আবেগের একটি বেছে নেওয়া হয়: আনন্দ, নিরপেক্ষ, হতাশা, দুঃখ, রাগ, বিস্ময়।', how3:'উপভাষা থেকে স্বাভাবিক প্রমিত বাংলায় রূপান্তর।', how4:'একই অনুবাদ, তবে মূল আবেগের সুর বজায় রেখে।',
    aboutTitle:'প্রকল্প সম্পর্কে', aboutText:'EmoDialect-Trans একটি গবেষণামূলক প্রোটোটাইপ। বর্তমান সংস্করণে কেবল ইন্টারফেস আছে এবং ফলাফল ডেমো ডেটা থেকে আসে।',
    foot:'প্রোটোটাইপ: এখানকার ফলাফল প্রকৃত এআই পূর্বাভাস নয়।', err:'বিশ্লেষণ করা যায়নি। আবার চেষ্টা করুন।',
    dialects:{Noakhali:'নোয়াখালী',Chittagong:'চট্টগ্রাম'}, emotions:{Joy:'আনন্দ',Neutral:'নিরপেক্ষ',Frustration:'হতাশা',Sadness:'দুঃখ',Anger:'রাগ',Surprise:'বিস্ময়'} },
  en: { home:'Home', how:'How it works', about:'About', demo:'Prototype · Demo mode',
    h1:'Your Regional Language, Understood by Everyone.', sub:'Write a sentence in Noakhali or Chittagong dialect. We show the dialect, the emotion, a Standard Bangla translation and an emotion-preserved translation.',
    inputLabel:'Your sentence', ph:'Type a Noakhali or Chittagong dialect sentence here…', analyze:'Analyze sentence', clear:'Clear', examples:'Try an example',
    empty:'Enter a sentence before analyzing.', emptyState:'Enter a sentence and press “Analyze sentence” to see the four results here.',
    s1:'Dialect Detection', s2:'Emotion Detection', s3:'Standard Bangla Translation', s4:'Emotion-Preserved Translation', working:'Processing…',
    conf:'Demo Confidence', confNote:'Illustrative value, not a prediction from a trained model.', copy:'Copy', copyAll:'Copy all results', copied:'Copied',
    demoBanner:'These are demo results. The final AI model is not connected yet.', history:'Recent analyses', noHist:'No history yet.', open:'Open', del:'Delete',
    clearHist:'Clear history', sure:'Are you sure?', yes:'Yes, clear', no:'Cancel', fbTitle:'Was this result helpful?', helpful:'Helpful', notHelpful:'Not helpful',
    fbPh:'Optional: a short comment', fbSend:'Save feedback', fbDone:'Your feedback is saved in this browser only. It was not sent to any server.',
    howTitle:'Four steps', how1:'Decides whether the sentence is Noakhali or Chittagong dialect.', how2:'Picks one of six emotions: Joy, Neutral, Frustration, Sadness, Anger, Surprise.', how3:'Converts the dialect into natural Standard Bangla.', how4:'The same translation, keeping the original emotional tone.',
    aboutTitle:'About the project', aboutText:'EmoDialect-Trans is a research prototype. This version has the interface only; results come from demo data.',
    foot:'Prototype: results here are not real AI predictions.', err:'Analysis failed. Please try again.',
    dialects:{Noakhali:'Noakhali',Chittagong:'Chittagong'}, emotions:{Joy:'Joy',Neutral:'Neutral',Frustration:'Frustration',Sadness:'Sadness',Anger:'Anger',Surprise:'Surprise'} },
}
export type Dict = typeof d.en & typeof x.en & typeof y.en & typeof z.en
export const t = (l: Lang): Dict => ({ ...d[l], ...x[l], ...y[l], ...z[l] })
