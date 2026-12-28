// Extra detail for each age page (merged into AGE_STAGES in lib/ages.js): play, daily rhythm, safety and when to
// talk to a doctor. General guidance only, in line with WHO, CDC and AAP advice. "Ages are a guide."
export const AGE_MORE = {
  "newborn-0-3-months": {
    play: ["Talk, sing and make faces close to your baby during awake times", "Short periods of tummy time on your chest, then on a firm surface, while you watch", "Skin-to-skin cuddles and gentle, slow massage", "Show a high-contrast card or your face and let baby look at their own pace"],
    rhythm: ["Feed when your baby shows hunger cues, day and night", "Keep days bright and busy, and nights dim and quiet, to help the body clock settle", "Watch for sleepy cues such as yawning and staring, and settle before baby is overtired", "Rest when your baby rests, and accept help with meals and chores"],
    safety: ["Always lay your baby on their back to sleep, on a firm, flat surface", "Keep the cot free of pillows, soft toys and loose blankets", "Support the head and neck whenever you lift or carry", "Wash hands before handling your baby, and keep the cord stump clean and dry", "Never leave your baby alone on a bed, sofa or changing surface"],
    doctor: ["Fever in a baby under three months", "Feeding poorly, or fewer wet nappies than usual", "Very sleepy and hard to wake, or unusually floppy", "Yellow skin or eyes that is getting worse", "Fast or noisy breathing, or any time you feel something is wrong"],
    mom: "Your own recovery counts too. Rest, food, and feeling supported all help, and so does asking for help early.",
  },
  "baby-3-6-months": {
    play: ["Daily tummy time, a little longer each week", "Hang a safe toy within reach so your baby can bat and grab it", "Copy your baby's sounds and wait for them to answer", "Play peek-a-boo and sing the same songs again and again", "Let baby feel different safe textures, such as a soft cloth or a rattle"],
    rhythm: ["A simple bedtime routine: bath or wash, massage, feed, song, bed", "Naps at roughly the same times, even if they move around a little", "Awake windows are still short, so watch for tired cues", "Feeds are still breast milk or formula only until your doctor advises otherwise"],
    safety: ["Keep small objects, coins and buttons out of reach, as everything goes to the mouth", "Never leave baby alone on a raised surface, as rolling can start suddenly", "Keep sleeping on the back, and move to a flat cot if baby dozes off in a seat", "Check bath water with your wrist or elbow, and stay within arm's reach", "Use a rear-facing car seat when travelling by car"],
    doctor: ["No smiles or response to sounds and faces", "Does not follow things with the eyes", "Seems very stiff or very floppy", "Not gaining weight, or feeds are getting harder", "Any worry about hearing or vision"],
    mom: "Many mothers return to work around now. A steady routine and one reliable caregiver make the change easier for both of you.",
  },
  "baby-6-12-months": {
    play: ["Sit baby up with safe toys to pass from hand to hand", "Roll a ball back and forth", "Let baby bang spoons and containers, and name the sounds", "Read short picture books, and point and name things", "Give space to crawl and pull up on safe furniture"],
    rhythm: ["Start solids from about six months, alongside breast milk or formula", "Offer a few tastes a day, and let baby set the pace", "Two or three naps shrinking to two, with a steady bedtime", "Keep meal and sleep times as steady as the day allows"],
    safety: ["Baby-proof the floor: cover sockets, lock low cupboards, fit stair gates", "Offer soft, mashed or finger-sized food, and stay with baby when eating to avoid choking", "Avoid whole nuts, grapes and hard raw pieces, and keep honey away before one year", "Anchor tall furniture and keep cords and blind strings out of reach", "Never leave baby alone in the bath, even for a moment"],
    doctor: ["Does not sit with support, or does not try to reach for things", "No babbling, or does not respond to their own name", "Loses skills they had before", "Very few foods accepted, or repeated vomiting after feeds", "A family history of allergies and questions about starting foods"],
    mom: "It is a busy stage. Share the load with a trusted caregiver so you can sleep, eat and take a break.",
  },
  "toddler-1-2-years": {
    play: ["Stack blocks and knock them down together", "Simple pretend play: feed a doll, talk on a toy phone", "Short walks outdoors to look at birds, trees and vehicles", "Name things in picture books and sing action songs", "Safe water and sand play, always with an adult beside them"],
    rhythm: ["Three meals and a couple of healthy snacks, eaten at the table with the family", "One afternoon nap, and a calm wind-down before bed", "Plenty of active play every day, in short bursts", "Small, steady routines help with big feelings, such as tantrums"],
    safety: ["Hold hands near roads and never let a toddler near the stairs, kitchen or balcony alone", "Store medicines, cleaning products and sharp things out of sight and reach", "Cut food small and keep sitting for meals, since choking risk stays high", "Fit window guards and keep furniture away from windows", "Keep your toddler in an appropriate car seat in the car"],
    doctor: ["Not walking by around 18 months", "Not saying any single words by 16 months, or losing words they had", "Does not point to show you things", "Does not seem to copy actions or sounds", "Strong worries about hearing, eating or behaviour"],
    mom: "Toddlers want to do everything themselves. A calm, regular caregiver can take some of the load while you work or rest.",
  },
  "toddler-2-3-years": {
    play: ["Simple puzzles, shape sorters and building blocks", "Colouring and drawing with chunky crayons", "Dress-up and pretend play, such as shop or doctor", "Dance, jump and kick a ball in safe space", "Talk about the day and ask simple questions"],
    rhythm: ["A predictable day with meals, play, rest and bed at regular times", "Give two simple choices to support independence", "A daily time for active play and one for quiet reading", "Begin to practise toilet skills when your child shows readiness, without pressure"],
    safety: ["Never leave a toddler alone near water, including buckets and ponds", "Keep medicines, button batteries and small magnets out of reach", "Supervise climbing, and use a helmet when cycling or on a scooter", "Keep screen time low and watch together, as WHO advises no more than an hour a day", "Teach simple road safety by holding hands and stopping at the kerb"],
    doctor: ["Very few words by 2 years, or speech that is hard to follow", "Does not use two-word phrases by about 2 to 3 years", "Does not copy others or play pretend", "Loses skills they had before", "Worries about hearing, vision, movement or behaviour"],
    mom: "This is the age of big opinions. Steady routines and kind limits make the days smoother.",
  },
  "preschool-3-5-years": {
    play: ["Story time every day, and let your child tell the story back", "Drawing, cutting, threading beads and early letters and numbers through play", "Playdates and group games to practise turn-taking and sharing", "Outdoor play: running, climbing, ball games and cycling", "Helping with simple chores, such as setting the table or watering plants"],
    rhythm: ["A fixed sleep and wake time, with a calm bedtime routine", "A regular morning routine to practise getting ready for school", "At least three hours a day of physical activity, with about an hour at a brisk pace (WHO)", "Meals with the family, and water as the main drink"],
    safety: ["Teach your child their name, your phone number and a trusted adult to find", "Use a child car seat or booster as advised for their size", "Keep teaching road safety: stop, look, listen and hold hands", "Supervise around water, and think about swimming lessons", "Talk about body safety in simple words, and that they can always tell you anything"],
    doctor: ["Speech that is hard for others to understand by age 4", "Trouble with simple instructions or with joining in play", "Very strong tantrums that do not ease, or worries about behaviour", "Seems to lose skills they once had", "Concerns about hearing, vision, sleep or toilet training"],
    mom: "School is close. Short, regular routines now make the move to school much easier.",
  },
};
