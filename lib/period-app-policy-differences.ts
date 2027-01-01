// Where an app's privacy policy and its Google Play "Data safety" summary don't match, read on 1 January 2027.
// Left out on purpose: differences that Google's own exceptions can explain (service providers, consent, anonymous data).
// Read both sources again before changing a line.
export type PolicyDifference = { id: string; label: string; policy: string; url: string }

export const differences: PolicyDifference[] = [
  { id: 'com.wachanga.womancalendar', label: 'Data can’t be deleted', policy: 'Lists a right to have your data erased. One policy covers all of the company’s apps', url: 'https://wachanga.com/eng/privacy' },
  { id: 'com.meetyou.intl', label: 'Data isn’t encrypted', policy: 'Says it encrypts personal data before sending it', url: 'https://www.meetyouintl.com/home/privacy.html' },
  { id: 'com.smsrobot.period', label: 'Collects only personal info and health', policy: 'Also lists location, device ID and how you use the app', url: 'https://www.smsrobot.com/privacypolicy_period.html' },
  { id: 'com.period.tracker.lite', label: 'Shares only app info and performance', policy: 'Advertising networks use your phone’s advertising ID', url: 'https://gpapps.com/support/privacy-policy/' },
  { id: 'com.lbrc.PeriodCalendar', label: 'Shares nothing', policy: 'May send your advertising ID to advertising partners unless you opt out', url: 'https://www.simpleinnovation.us/my-calendar/privacy-policy' },
  { id: 'com.womanlog', label: 'Collects nothing', policy: 'With an account, your email and cycle data are stored on its servers. It also processes your IP address and device ID', url: 'https://www.womanlog.com/privacy_policy' },
  { id: 'ru.morizo.clatch', label: 'Location isn’t among the data it collects', policy: 'Lists location among the data it processes (in Russian)', url: 'https://clatch.app/policy' },
  { id: 'com.glow.android.eve', label: 'Shares only app activity and app performance', policy: 'May share names, email addresses and device IDs with advertising companies', url: 'https://glowing.com/privacy' },
  { id: 'com.glow.android', label: 'Shares only app activity and app performance', policy: 'May share names, email addresses and device IDs with advertising companies', url: 'https://glowing.com/privacy' },
  { id: 'com.naturalcycles.cordova', label: 'Shares nothing', policy: 'Matches scrambled contact data with social media platforms for its ads, unless you opt out. It says sensitive data is not used for this', url: 'https://www.naturalcycles.com/other/legal/privacy' },
  { id: 'com.brc.PeriodTrackerDiary', label: 'Shares nothing', policy: 'May send your advertising ID to advertising partners unless you opt out', url: 'https://www.simpleinnovation.us/period-tracker/privacy-policy' },
  { id: 'com.period.tracker.menstrual.cycle.menses.calendar.ovulation', label: 'Collects nothing, and data can’t be deleted', policy: 'Says it collects your name and email if you register, and that you can ask for deletion', url: 'https://dictionarytranslator.app/periodtracker2/privacy/' },
  { id: 'com.stardust.app', label: 'Health isn’t among the data it collects', policy: 'Says it collects reproductive and sexual health information, including menstrual activity', url: 'https://stardust.app/privacy-policy' },
  { id: 'life.femin.pregnancy.period', label: 'Health and personal info aren’t among the data it collects', policy: 'Lists name, email and cycle dates, if you enter them', url: 'https://femin.life/privacy-policy/' },
  { id: 'com.smsrobot.periodlite', label: 'Collects only personal info and health', policy: 'Also lists location, device ID and how you use the app', url: 'https://smsrobot.com/privacypolicy_bloom.html' },
  { id: 'com.period.tracker.women.health.nutrition', label: 'Collects nothing', policy: 'Lists cycle dates, symptoms, pregnancy information, usage and a location taken from your IP address', url: 'https://android.femverse.ai/privacy-policy/' },
  { id: 'com.oky', label: 'Collects only app activity and app performance', policy: 'Asks for a display name, birth month and province, and stores period dates on its servers in a form it says can’t identify you', url: 'https://okyapp.info/privacy-policy/' },
  { id: 'co.bellehealth.bellehealth', label: 'Shares nothing', policy: 'Shares “minimal technical data” with advertising networks', url: 'https://bellehealth.co/privacy-policy' },
  { id: 'com.cicla.app', label: 'Location isn’t among the data it collects', policy: 'Says it collects your approximate location', url: 'https://cicleapp.rf.gd/en/privacy.html' },
  { id: 'flora.period.tracker.fertility.female.health.calendar.ai.app', label: 'Collects nothing', policy: 'Lists name, email, health information you enter and usage (in Japanese)', url: 'https://main.flora-tech.jp/ja/privacy-app' },
]
