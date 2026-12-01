"""DRAFT: the 13 new focused questions for the dynamic Character Finder (owner's plan of 1 December 2026; DESIGN.md
section 13). Not used by the prototype or the review page. Same format as prototype/finder.py's Q, plus one new effect:

    'clan': {'great': n, 'minor': n, 'imperial': n, 'brotherhood': n, 'spider': n}
        points by the kind of clan a School belongs to. This is data the app already holds (each School's Clan), so it
        needs no new rating, only a small addition to the scoring.

Each entry: id -> (question, [(answer, effects)], family the dynamic finder asks it for).
"""
NP = ('No preference', {})

QDRAFT = {
 # ---- Duellists
 'duel_edge': ('What makes them so dangerous with a sword?', [
    ('Speed and elegance: the duel is an art, won before the other blade is drawn', {'tags': {'skirmisher': 3, 'artist': 1, 'duelist': 1}}),
    ('Patience: they read the fight and strike only at the perfect moment', {'tags': {'duelist': 2}, 'clan': {'minor': 2}, 'honor': {'high': 1}}),
    ('Faith: the sword is their path to enlightenment', {'tags': {'mystic': 3}}),
    ("Two blades at once, in their family's famous style",{'tags': {'duelist': 2, 'mystic': 1}, 'clan': {'great': 1}}),
    NP], 'duellists'),
 'duel_stage': ('When they are not duelling, what is their life like?', [
    ("A courtier's life: poetry, tea and politics", {'homes': {'court': 3}, 'tags': {'artist': 1}}),
    ("A soldier's life in the mountains, serving their clan as their family always has", {'homes': {'mountains': 2}, 'niche': {1: 2}}),
    ("A hermit's life: no armour, no comfort, only the sword and the mountain", {'tags': {'mystic': 2}, 'homes': {'mountains': 2}, 'niche': {2: 1}}),
    ('A humble life in a small clan, where every blade matters', {'clan': {'minor': 3}, 'honor': {'high': 1}}),
    NP], 'duellists'),
 # ---- Courtiers, schemers and magistrates
 'words_backup': ('When words are not enough, what do they fall back on?', [
    ('A sword they know how to use', {'roles': {'Bushi': 3}}),
    ("The law: as a magistrate, they can have you arrested", {'tags': {'investigator': 3}, 'homes': {'underworld': 1}}),
    ('Friends in high places who owe them favours', {'tags': {'diplomat': 2}, 'homes': {'court': 1}}),
    ('Someone else to do the dirty work', {'tags': {'schemer': 2}, 'roles': {'Courtier': 1}}),
    ('Slipping away unseen', {'tags': {'stealth': 3}}),
    ('Money: everyone has a price', {'tags': {'merchant': 3}}),
    NP], 'courtiers and schemers'),
 'words_master': ('Whom do they serve, first and last?', [
    ('The Emperor himself', {'clan': {'imperial': 3}}),
    ("Their lord, and the glory of their Clan's victories", {'clan': {'great': 2}, 'honor': {'high': 1}, 'homes': {'battlefield': 1}}),
    ('The truth, however inconvenient, whoever it embarrasses at court', {'tags': {'investigator': 3}, 'roles': {'Courtier': 1}}),
    ("Their family's fortune", {'tags': {'merchant': 3}}),
    ('Peace: they would rather settle a quarrel than win it', {'tags': {'diplomat': 2, 'traveller': 1}, 'homes': {'plains': 2}}),
    ('Only themselves', {'tags': {'schemer': 2}, 'honor': {'low': 2}}),
    NP], 'courtiers and schemers'),
 # ---- Front-line fighters
 'front_enemy': ('Which enemy have they trained all their life to face?', [
    ('Monsters from the Shadowlands', {'tags': {'monster-hunter': 3}, 'homes': {'wall': 1}}),
    ("Rival clans' armies, leading the attack as a general", {'tags': {'commander': 3}, 'homes': {'battlefield': 1}}),
    ("Rival clans' armies, holding the line shoulder to shoulder", {'tags': {'frontline': 2}, 'homes': {'battlefield': 2}}),
    ('Anyone who threatens the one they guard', {'tags': {'bodyguard': 3, 'frontline': 1}, 'clan': {'great': 1}}),
    ("Assassins coming for the Emperor", {'tags': {'bodyguard': 2}, 'clan': {'imperial': 2}}),
    ('Bandits and outlaws, outnumbered as always', {'homes': {'road': 2}, 'clan': {'minor': 2}}),
    ("Raiders on the Empire's wild mountain frontier", {'homes': {'mountains': 2}, 'clan': {'minor': 2}, 'tags': {'unarmed': 1}}),
    ('Anyone at all: they charge with no thought for their own life', {'tags': {'all-out': 3}}),
    NP], 'front-line fighters'),
 # ---- Everyone: the kind of clan (new dimension, from data the app already has)
 # When ronin Schools are added (owner, 1 December 2026): add an answer of their own, such as
 # "Masterless: a ronin, with no clan at all", and drop "Outside the clans" from the Brotherhood answer.
 'standing': ('Where do they stand in the Empire?', [
    ('A Great Clan: famous, proud and powerful', {'clan': {'great': 3}}),
    ('A small Minor Clan that has to fight for respect', {'clan': {'minor': 3}}),
    ('One of the Imperial families, serving the Emperor directly', {'clan': {'imperial': 3}}),
    ('Outside the clans: a monk of the Brotherhood', {'clan': {'brotherhood': 3}}),
    ('Among outcasts the Empire would rather forget', {'clan': {'spider': 3}, 'honor': {'low': 1}}),
    NP], 'any'),
 # ---- Scouts and hunters
 'hunt_prey': ('What do they hunt?', [
    ('Monsters, deep inside the Shadowlands itself', {'tags': {'monster-hunter': 2, 'stealth': 1}, 'homes': {'wilds': 1}}),
    ('Monsters at the Wall: holding the line against them', {'tags': {'monster-hunter': 2, 'frontline': 2}, 'homes': {'wall': 1}}),
    ('Sorcerers and the Tainted, hiding among ordinary people', {'tags': {'monster-hunter': 2, 'investigator': 2}}),
    ('Ghosts and spirits that should not be here', {'tags': {'spirits': 3}}),
    ('Fugitives and criminals', {'tags': {'investigator': 3}}),
    ("The enemy army's scouts, officers and supplies", {'tags': {'stealth': 2, 'skirmisher': 1}, 'homes': {'battlefield': 1}}),
    ('Enemy soldiers, with a trained warcat fighting at their side', {'tags': {'beast': 3}, 'homes': {'battlefield': 1}}),
    NP], 'scouts and hunters'),
 # ---- Horsemen
 'horse_role': ('What do they do best on horseback?', [
    ('Charge headlong into the enemy', {'tags': {'frontline': 2, 'all-out': 2}}),
    ('Hit hard and fast, then wheel round to strike again',{'tags': {'skirmisher': 2, 'frontline': 1}}),
    ('Ride down Tainted horrors', {'tags': {'monster-hunter': 3}}),
    ('Shoot from the saddle', {'tags': {'archer': 3}}),
    ('Ride to the battle, then fight on foot', {'tags': {'frontline': 2, 'traveller': 2}}),
    ('Guard their companions, with honour above all', {'tags': {'bodyguard': 3}, 'honor': {'high': 1}}),
    NP], 'horsemen'),
 # ---- Spies and ninja
 'shadow_how': ('How and why do they use stealth?', [      # the owner's wording, 1 December 2026
    ('To disguise themselves as someone else', {'tags': {'artist': 2, 'schemer': 1}}),
    ('To be an unseen shadow, sneaking into places', {'tags': {'stealth': 3}}),
    ('To hide in plain sight at court', {'tags': {'schemer': 2}, 'homes': {'court': 2}}),
    ('To scout ahead of an army and ambush its officers and supplies', {'tags': {'skirmisher': 2, 'archer': 1}, 'homes': {'battlefield': 1}}),
    ('To protect someone from the shadows', {'tags': {'bodyguard': 3}}),
    ('To smuggle forbidden goods', {'tags': {'merchant': 3}, 'homes': {'underworld': 1}}),
    ('To step from shadow to shadow, with powers no honest person should have', {'tags': {'forbidden': 3}}),
    NP], 'spies and ninja'),
 # ---- Shugenja (beyond their element)
 'priest_reputation': ('How do other priests see them?', [
    ('The most learned of all, masters of every kind of magic', {'tags': {'scholar': 3}, 'homes': {'library': 1}}),
    ('Keepers of ancient rites, who speak with the ancestors', {'tags': {'spirits': 2, 'scholar': 1}, 'honor': {'high': 1}}),
    ('Experimenters and alchemists, always studying something new', {'tags': {'strange-magic': 3, 'scholar': 1}}),
    ('Warrior-priests: the most militant of all, with spells stored up ready for battle', {'tags': {'battle-magic': 3, 'strange-magic': 1}}),
    ('Peacemakers: they use magic to protect and heal, never to harm', {'tags': {'protector-magic': 2, 'healer': 2}}),
    ('Wanderers who rarely visit a temple', {'tags': {'traveller': 3}}),
    ('Dangerous: they walk close to forbidden power', {'tags': {'forbidden': 2}, 'honor': {'low': 2}}),
    NP], 'shugenja'),
 'priest_people': ('Who depends on their magic most?', [
    ('The soldiers on the Wall, fighting the Shadowlands', {'tags': {'monster-hunter': 2, 'battle-magic': 1}, 'homes': {'wall': 3}}),
    ('Their clan\'s spies, who need magic no one can see', {'tags': {'schemer': 2, 'stealth': 2}}),
    ("Their clan's diplomacy: their magic helps them win people over at court", {'tags': {'diplomat': 3}}),
    ('The Emperor and his family, whom they guard', {'tags': {'bodyguard': 2, 'protector-magic': 1}, 'clan': {'imperial': 2}}),
    ('Anyone who needs the protection of written wards and charms', {'tags': {'protector-magic': 3}}),
    ('A ship and its crew', {'tags': {'sailor': 3}, 'homes': {'sea': 1}}),
    ('The animals and spirits of the wild', {'tags': {'nature': 2, 'beast': 2}}),
    ('The sick and the dying', {'tags': {'healer': 3}}),
    NP], 'shugenja'),
 # ---- Monks
 'monk_path': ('What is their path to enlightenment?', [
    ('The body: training, fighting and enduring', {'tags': {'unarmed': 2, 'frontline': 2}}),
    ('Study: seeking new truths about the self and the universe', {'tags': {'scholar': 2, 'mystic': 2}, 'honor': {'high': 1}}),
    ('Service: healing and helping others', {'tags': {'healer': 3, 'diplomat': 1}}),
    ('The spirits, the ancestors and the Fortunes', {'tags': {'spirits': 3}}),
    ('Stillness: meditation, far from the world', {'tags': {'mystic': 2}, 'homes': {'mountains': 2}}),
    ('Fury: they find enlightenment in brutal, violent action', {'tags': {'all-out': 3, 'unarmed': 1}}),
    ('The bow: archery as a path to enlightenment', {'tags': {'archer': 3}}),
    ('The sacred tattoos of the Dragon', {'clan': {'great': 3}, 'homes': {'mountains': 1}, 'niche': {1: 2}}),
    NP], 'monks'),
 'monk_world': ('How do they live among other people?', [
    ('Wandering the roads, seeking out dangers to the Empire and helping heroes rise to face them',{'homes': {'road': 3}, 'tags': {'traveller': 1}}),
    ('Advising lords and generals', {'homes': {'court': 3}, 'tags': {'diplomat': 1}}),
    ('In a great library, keeping the knowledge of ages past', {'homes': {'library': 3}, 'tags': {'scholar': 1}}),
    ('At court, where their learning wins them influence', {'homes': {'court': 2}, 'tags': {'scholar': 2}}),
    ('Apart, in a remote monastery', {'homes': {'mountains': 3}}),
    ('Settling quarrels and making peace between people', {'tags': {'diplomat': 3}}),
    ('Fighting beside samurai', {'tags': {'frontline': 2}, 'homes': {'battlefield': 1}}),
    ('In secret, for a cause others call heresy', {'niche': {3: 3}, 'tags': {'schemer': 1}}),
    NP], 'monks'),
}
