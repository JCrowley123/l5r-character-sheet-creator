"""Writes QUESTIONS-DRAFT.md (one question per card) from questions_draft.py and check-report.json. Run check_questions.py first."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from questions_draft import QDRAFT
rep = json.load(open(os.path.join(HERE, 'check-report.json'), encoding='utf-8'))
FAM = {'duellists': 'several duellists', 'courtiers and schemers': 'several courtiers, schemers or magistrates',
       'front-line fighters': 'several front-line fighters', 'any': 'the leading Schools come from different kinds of clan',
       'scouts and hunters': 'several scouts or hunters', 'horsemen': 'several horse Schools', 'spies and ninja': 'several spies or ninja',
       'shugenja': 'several shugenja', 'monks': 'several monk orders'}
NOTE = {
 'duel_edge': '**Reworded at your review, 1 December.** "Grace" pointed to Suzume, but the book describes the Kakita as the graceful duellists, so a novice would have been misled. Kakita\'s answer now carries both speed and elegance. Suzume\'s is patience, which the book gives them: they read the fight, even slowing down to strike harder. "Calm" then sounded too close to patience, and the book calls the Mirumoto calm, so the Taoist Swordsman\'s answer is now faith: they pursue enlightenment and the sword equally. Each answer is now a different kind of thing (speed, timing, belief, technique). Separates all four duellists. There are no ratings for patience or for two-sword fighting, so those two answers lean on the Schools\' other traits (Suzume: a small clan and strict honour; Mirumoto: a Great Clan and a touch of the mystic).',
 'duel_stage': '**Rewritten at your review, 1 December**, to be stronger. Question 1 asks how they fight; this one asks about their life away from the duel, where the book sets the four apart: the Kakita live at court, the Mirumoto rule their clan and fill its armies, the Taoist Swordsmen live as ascetic hermits in the mountains, and the Suzume belong to a small, poor clan. It now separates all four, including Mirumoto Bushi from the Taoist Swordsman, which the first version could not.',
 'words_backup': 'Built for your Soshi Magistrate tester. A player who chose "Words" can still say their character carries a sword, which lifts the Bushi Schools that work through words (the Soshi and Doji Magistrates, Lion\'s Shadow, Bayushi Bushi) above the Courtier Schools, or that they have the law behind them, which now points to the Soshi Magistrate. **Strengthened before your review, 1 December:** "The law" first pointed to the Tsuruchi Bounty Hunter, so it now names magistrates; and a "Friends in high places" answer is added for the diplomats (Doji Courtier), who had none. The other courtiers are told apart by the second courtier question and by today\'s "how do they get their way" question.',
 'words_master': 'Each answer is someone to serve or a strong idea to serve. **Revised at your review, 1 December:** the Otomo and the Miya both serve the Emperor, so a novice would give the same answer for either; there is now one Imperial answer for both, and today\'s questions tell them apart by how they work (secrets and leverage for the Otomo, charm and the road for the Miya). The Ide answer is now the strong idea the book gives them, peace, instead of the vague "understanding between peoples". "The truth" points to the Kitsuki and "the glory of their Clan\'s victories" to the Ikoma Bard. With question 3, the two courtier questions single out eight of the 17 courtier and schemer Schools and the two Imperial ones as a pair; most of the rest are told apart by the spies, hunters and Home questions.',
 'front_enemy': 'Separates the front-line Schools by the enemy they train for. **Strengthened before your review, 1 December:** the first version singled out only five of 17, and its bodyguard answer pointed to the Seppun rather than the Daidoji, the Core Rulebook\'s best-known bodyguards. Now the Daidoji guard anyone they are charged with and the Seppun guard the Emperor; "rival armies" is split into the general (Akodo) and the soldier in the line (Lion Elite Spearmen); and the Toku (outnumbered against bandits) and the Badger (raiders on the mountain frontier) have answers of their own. **At your review:** the frontier answer\'s words describe the Badger, who guard the Great Wall of the North against invasion, but it first scored for the Boar; a small lean on the Badger\'s wrestling style now makes it theirs. It singles out eight of 17. The horse Schools, the Matsu Beastmaster, Yotsu and Daigotsu are told apart by their own families\' questions, and the Boar by today\'s complexity question (they are Straightforward).',
 'standing': 'Uses the kind of clan each School belongs to, which the app already knows: no new ratings, only a small addition to the scoring. It splits the 105 Schools into five groups (Great Clans 59, Minor Clans 14, Imperial 4, Brotherhood 22, Spider 6), and it separates pairs like Kakita (Great Clan) and Suzume (Minor Clan). Your design avoided a "pick a Clan" question; this asks only the kind of clan, never which one. Say if it still feels too close. **Strengthened before your review, 1 December:** the Imperial answer first read "In the service of the Emperor himself", but every samurai serves the Emperor in the end, through their lord, so a novice wanting a loyal Great Clan samurai could have picked it. It now names the Imperial families, as the other answers name their group. It never singles out one School on its own: it is asked only when the front-runners come from different kinds of clan, for example Kakita (a Great Clan) and Suzume (a Minor Clan), or the Togashi Tattooed Order (the Dragon, a Great Clan) and the Brotherhood\'s orders. Some family questions also give points for the kind of clan, so when the finder is built we will measure that it does not count twice. **At your review:** when the ronin Schools are added, ronin get an answer of their own (for example "Masterless: a ronin, with no clan at all") rather than sharing "Among outcasts" with the Spider, who play very differently; and the Brotherhood answer then drops "Outside the clans", since ronin are outside them too.',
 'hunt_prey': 'Separates seven of the ten hunters. **Strengthened before your review, 1 December:** the last answer first read "Game in the deep forest, with a falcon or a hound" and pointed to the Matsu Beastmaster, but the book gives the Matsu Beastmaster a warcat that fights beside them in battle (your spot check, The Great Clans p.137), not a falcon or a hound for hunting game. A player who wants an animal companion would not have recognised them. The answer now names the warcat and the battlefield. The Hida Pragmatist, Hiruma Scout and Moto Vindicator are told apart by other questions (fighting style, how unusual, horses).',
 'horse_role': 'Separates all six horse Schools. Each answer matches what the book says of its School: the Moto\'s untamed charge, the Vindicators sworn to destroy the Tainted, the Shinjo\'s mounted archery (Rank 3), the Mounted Infantry who ride to battle and then dismount to hold the line, and the Battle Maidens\' honour. **Strengthened before your review, 1 December:** the Ox\'s answer first ended "then wheel away", which sounds like light raiders who strike and retreat; the book describes the Morito as heavy cavalry meant to smash the centre of an army, quick to manoeuvre (Core Rulebook pp.223–224). It now reads "then wheel round to strike again".',
 'shadow_how': 'Separates six of the ten. The Hiruma Bushi and Scout are told apart by the hunting question, and Lion\'s Shadow comes a close second to Bayushi Bushi on "Hidden in plain sight at court".',
 'priest_reputation': 'Adds tradition and reputation to what today\'s magic and Element questions already ask.',
 'priest_people': 'Adds which clan and which people a priest serves.',
 'monk_path': 'Monks are the hardest family: many orders are rated almost alike, because the books describe them alike (your Decision 6). Together the two monk questions separate ten of the 28 orders.',
 'monk_world': 'The second monk question: where the order lives and works.',
}
APPROVED = {'duel_edge': '1 December 2026', 'duel_stage': '1 December 2026', 'words_backup': '1 December 2026', 'words_master': '1 December 2026', 'front_enemy': '1 December 2026', 'standing': '1 December 2026', 'hunt_prey': '1 December 2026', 'horse_role': '1 December 2026'}   # questions the owner has approved as worded
TITLE = {'duel_edge': 'Duellists, 1', 'duel_stage': 'Duellists, 2', 'words_backup': 'Courtiers and schemers, 1', 'words_master': 'Courtiers and schemers, 2',
         'front_enemy': 'Front-line fighters', 'standing': 'Everyone: the kind of clan', 'hunt_prey': 'Scouts and hunters', 'horse_role': 'Horsemen',
         'shadow_how': 'Spies and ninja', 'priest_reputation': 'Shugenja, 1', 'priest_people': 'Shugenja, 2', 'monk_path': 'Monks, 1', 'monk_world': 'Monks, 2'}
out = ['# The 13 new questions (draft, for the owner)', '',
 'These are the 13 focused questions for the dynamic Character Finder agreed on 1 December 2026. Nothing uses them yet: '
 'the live finder, the review page and the ratings are unchanged. They will be refined once more answer codes arrive.', '',
 '**How to review a card:** read the question and its answers as a new player would. Answer **keep**, **reword** (say how) '
 'or **drop**. "Points towards" is the School each answer favours most, among the Schools the question is asked about; it '
 'comes from an on-paper check against today\'s ratings, not from real players.', '',
 'Every question also has a **No preference** answer, as all questions do now.', '',
 '| # | Family | Question |', '|---|---|---|']
for i, (qid, (text, answers, fam)) in enumerate(QDRAFT.items(), 1):
    out.append('| %d | %s | %s |' % (i, TITLE[qid], text))
for i, (qid, (text, answers, fam)) in enumerate(QDRAFT.items(), 1):
    r = rep[qid]
    out += ['', '---', '', '## %d. %s' % (i, TITLE[qid]), '', '**"%s"**' % text, '',
            '*Asked when:* %s are among the front-runners.' % FAM[fam] if fam != 'any' else '*Asked when:* %s.' % FAM[fam], '',
            '| Answer | Points towards |', '|---|---|']
    rows = {row['answer']: row for row in r['rows']}
    for label, e in answers:
        if not e: continue
        lead = rows[label]['leaders']
        if fam == 'any':
            pt = {'great': 'the Great Clans\' Schools', 'minor': 'the Minor Clans\' Schools', 'imperial': 'the Imperial families\' Schools',
                  'brotherhood': 'the Brotherhood\'s monk orders', 'spider': 'the Spider Clan\'s Schools'}[next(iter(e['clan']))]
        else:
            pt = ', '.join(lead[:3]) + (' and %d more' % (len(lead) - 3) if len(lead) > 3 else '') if lead else '*(none in this family)*'
        out.append('| %s | %s |' % (label, pt))
    out += ['', NOTE[qid], '', ('**Your answer:** ☑ Keep (approved by the owner, %s)' % APPROVED[qid]) if qid in APPROVED else '**Your answer:** ☐ Keep ☐ Reword ☐ Drop']
open(os.path.join(HERE, 'QUESTIONS-DRAFT.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(out) + '\n')
print('written', len(QDRAFT), 'cards')
