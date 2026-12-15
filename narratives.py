"""Case-study copy grounded in Richie's account; proposed measures are not results."""
def refine(projects):
    paw, game, nomi = projects
    paw['summary'] = 'A dog-welfare reporting app for Bali. I translated community research into reporting rules and proposed shared case tracking.'
    paw['brief'] = [
        ('The challenge', 'Reports arrived through scattered chats and records, with no clear view of who was responding.'),
        ('My contribution', 'Led research and requirements, designed the initial decision tree, and simplified the rules with a teammate. Coding was handled by teammates.'),
        ('What we delivered', 'A TestFlight build tested end to end by Little Steps Matter at a demo. Live rescue impact has not been measured.')]
    game.update(
        summary='A time-loop adventure built in nine weeks. I managed scope and delivery, and co-led screenplay redevelopment with the Game Design Lead.',
        lead='A psychological adventure following Anin through a repeating school day. I managed a six-person team’s scope, milestones, and dependencies to help deliver a playable TestFlight build within nine weeks.',
        brief=[('The challenge', 'Bring story, art, code, and sound together within a nine-week project.'), ('My contribution', 'Managed priorities and delivery, co-led screenplay redevelopment with the Game Design Lead, and created original sound effects.'), ('What we delivered', 'A playable TestFlight build within the project timeline. First-time player comprehension still needs further testing.')],
        sections=[
            ('Context', 'One story. Several disciplines. Nine weeks.', [
                ('The production problem', 'The game depended on programming, art, narrative, design, and audio coming together. A change to the time-loop rules could affect both the story and the work needed to build it. Narrative inconsistencies made scope and coordination especially important.')]),
            ('Decisions', 'Protect the core experience before adding more.', [
                ('Simplify the rules and playable scope', 'I simplified the time-loop rules and narrowed the playable experience. The trade-off was less breadth in the first build, so we could focus on a coherent story within the available time.'),
                ('Resolve the story alongside the schedule', 'I identified narrative inconsistencies and co-led screenplay redevelopment with the Game Design Lead. We realigned the team around the story rather than treating it as a separate issue to fix after production.')]),
            ('Delivery', 'Turn priorities into a working rhythm.', [
                ('Make dependencies visible', 'I set milestones and tracked deadlines, dependencies, and blockers across the six-person team. This connected each discipline’s work to the playable build we were trying to deliver.'),
                ('Leave room to review and adjust', 'I introduced weekly development and testing cycles and defined QA and playtesting priorities. I also contributed original sound effects and supported pitching and exhibition preparation.')]),
            ('Evidence', 'A playable release within the project timeline.', [
                ('What the team delivered', 'We released the game on TestFlight within the nine-week project. My contribution was scope and delivery management, shared screenplay redevelopment, and sound effects.'),
                ('What the release does not establish', 'Shipping a playable build does not tell us whether new players understand the story or the loop. I would test that separately rather than claim the scope changes improved comprehension.')]),
            ('Measurement', 'Test whether players know what to do next.', [
                ('A proposed next playtest', 'Observe first-time players without explaining the rules. Track how many complete the opening objective without help, where they ask for hints, and where they stop. Ask them to explain the loop in their own words. These are proposed checks; no baseline is claimed here.')])],
        reflection='Project management meant making choices about the experience as well as the schedule. A smaller scope only works if the pieces still make sense together.',
        next='Use the first-time playtest to identify whether confusion comes from the rules, the story, or the interface before deciding what to change.')
    nomi.update(
        summary='A children’s body-safety app built with a five-person team. I brought user and expert input into scope discussions and kept decisions documented.',
        lead='Nomi introduces body safety and personal boundaries through illustrated stories and activities. I coordinated a five-person team, interviewed users and experts, and documented the scope and feature decisions guiding delivery.',
        brief=[('The challenge', 'Balance sensitive learning content, narration, and the work a small team could deliver.'), ('My contribution', 'Conducted user and expert interviews, proposed a narrower learning scope, documented decisions, and coordinated delivery.'), ('What we delivered', 'An iOS app released on the App Store. Learning outcomes have not yet been measured.')],
        sections=[
            ('Context', 'Decide what the first learning experience should cover.', [
                ('More topics meant more work to get right', 'Each topic added content to prepare and functionality to build. The team needed to balance breadth with the care required for a children’s body-safety experience.')]),
            ('Discovery', 'Bring relevant expertise into product discussions.', [
                ('My research contribution', 'I interviewed users and experts, including doctors and psychologists, to inform content and feature discussions. I brought their input into scope discussions so the team could consider perspectives beyond our own assumptions.')]),
            ('Decisions', 'Make scope and access part of the same conversation.', [
                ('Propose one core module', 'I proposed focusing on one core educational module to reduce competing demands on development time. The rationale was to make the first experience manageable before expanding the content.'),
                ('Keep narration in the requirements', 'I kept voice narration in the requirements and accessibility in prioritization discussions. Narration offered another way to follow the content alongside on-screen text; its usability still needed testing with the intended audience.'),
                ('Document decisions when priorities compete', 'I facilitated discussions when priorities conflicted and maintained a shared record of decisions and requirements. My contribution was helping the team work from an agreed direction and making the choices traceable.')]),
            ('Delivery', 'Connect research, requirements, and the team.', [
                ('Coordination across five people', 'I coordinated multidisciplinary development, managed scope and feature-priority discussions, and supported delivery and exhibition preparation. The implementation was a team effort; my focus was research, documentation, and coordination.')]),
            ('Evidence', 'A public release, with learning still to evaluate.', [
                ('What shipped', 'Nomi is available on the App Store following its TestFlight release. This establishes that the team delivered the product, not that it produced a measured improvement in children’s learning.')]),
            ('Measurement', 'Check usability before claiming learning impact.', [
                ('A proposed supervised evaluation', 'With caregivers and relevant experts, observe whether children can navigate a story and use narration. Record task completion and where adult help is needed. Assess content understanding separately with expert guidance. These are next steps, not completed tests or measured results.')])],
        reflection='For a children’s learning product, scope decisions also affect how carefully each topic can be prepared. I learned to connect expert input to practical priorities and keep the reasons behind those choices visible to the team.',
        next='Review the core content with experts and caregivers, then test navigation and narration in supervised sessions before expanding the learning experience.')
