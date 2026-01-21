#!/usr/bin/env python3
# -*- coding: utf-8 -*-

with open('record_label_site.html', 'r', encoding='utf-8') as f:
    content = f.read()

old_bio = "bio: 'The mastermind shaping VME's sound and strategy—production, management, and promotion under one roof.',"
new_bio = "bio: 'Beanut is the embodiment of Versatile Minds Entertainment\\'s mission—creative ownership, cultural truth, and generational vision. Raised in Louisiana, shaped in Detroit, and now based in Ohio, Beanut\\'s journey reflects the sound, struggle, and soul of multiple regions. That diversity is embedded in everything he touches. He is not just an artist, but a manager, producer, creative architect, and serial entrepreneur who understands music as both culture and business. As an artist, Beanut blends hip hop, R&B, Southern soul, reggae, and experimental sounds into music that speaks to love, resilience, wealth consciousness, and community empowerment. As a producer, he develops records from concept to completion, leveraging both traditional musicianship and cutting-edge AI tools to push creative boundaries while maintaining authenticity. Beyond the studio, Beanut serves as a manager and strategist, guiding artists through branding, content strategy, distribution, and long-term career planning. His focus is not on short-term clout, but on ownership, sustainability, and legacy. In addition to music, Beanut is a cereal entrepreneur, applying the same creativity and discipline from entertainment into consumer brands—proving that artistry and entrepreneurship are not separate paths, but parallel ones. His ventures reflect a broader philosophy: build assets, tell your story, and control your narrative. At VME, Beanut is the connective force—bridging art, business, and innovation. Whether developing talent, producing records, or building brands, his work is driven by one principle: Versatility isn\\'t optional—it\\'s survival.',"

if old_bio in content:
    content = content.replace(old_bio, new_bio)
    with open('record_label_site.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print('✓ Replacement successful!')
else:
    print('✗ Old bio string not found - checking what we have...')
    # Try to find the line and show what we have
    lines = content.split('\n')
    for i, line in enumerate(lines):
        if 'mastermind shaping VME' in line:
            print(f'Found at line {i+1}: {repr(line)}')
