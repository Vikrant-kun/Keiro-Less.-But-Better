import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { PageHero } from './CollectionsPage';

/**
 * JournalPage
 * Three editorial articles presented as a curated index.
 * Each article has a featured image, category, title, excerpt, and reading time.
 * Articles are about: 1) Minimalism, 2) Japanese Craft, 3) Slow Living.
 */

const articles = [
    {
        id: 'joy-of-less',
        issue: 'No. 01',
        category: 'Minimalism',
        date: 'February 2026',
        readTime: '8 min read',
        image: '/collection-1.jpg',
        title: 'The Joy of Less',
        subtitle: 'On editing your life down to what truly matters',
        excerpt:
            'There is a common misconception that minimalism is about deprivation — about having less so that you suffer less, consume less, want less. But the minimalism we believe in at Keiro is almost the opposite: it is about having precisely enough so that nothing dilutes your attention, and everything you own earns its place in your daily life.',
        body: [
            'The philosopher Diogenes slept in a barrel and bothered Plato at every opportunity. He was not, by most accounts, a great advertisement for voluntary simplicity. And yet his essential question — how much do we actually need? — remains one of the most subversive things you can ask in a consumer economy.',
            'The honest answer, when most of us look around our homes, is "less." Not because more things are inherently bad, but because more things dilute. Every unnecessary object requires a small tax of your attention: to move it, to clean it, to decide what to do with it. This tax compounds silently. A cluttered space is a cluttered mind — not metaphorically, but literally.',
            'The practice of reduction is not a one-time event but an ongoing discipline, like pruning a garden. You clear space not to leave it empty, but to allow what remains to be fully seen. An Arita porcelain cup on a bare wooden surface is a small event. The same cup lost in a cabinet of a hundred things is nothing at all.',
            'At Keiro, we make things we believe belong in the "remains." Objects that, once cleared of the noise around them, will still be there — still beautiful, still useful, still worth the space they occupy. We are not building a collection. We are curating a practice.',
        ],
    },
    {
        id: 'mono-no-aware',
        issue: 'No. 02',
        category: 'Japanese Craft',
        date: 'January 2026',
        readTime: '11 min read',
        image: '/collection-3.jpg',
        title: 'Mono no Aware',
        subtitle: 'The poignant beauty of things that pass',
        excerpt:
            'Mono no aware (物の哀れ) is a Japanese aesthetic concept that translates, roughly, as "the pathos of things." It describes the bittersweet awareness that all things are transient — that the cherry blossom is beautiful precisely because it falls, that a wooden bowl is precious precisely because it will one day crack.',
        body: [
            'Japanese aesthetics has always been strange to Western sensibilities because it does not fear time the way Western aesthetics does. Where a Western collector might lacquer and protect an antique chair to preserve its original state, a Japanese craftsperson values the marks of age — the scratches, the fading, the slight warping — as evidence of a life lived fully and honestly.',
            'This is the wabi-sabi tradition: finding beauty not in perfection but in impermanence and incompleteness. A raku tea bowl is not flawed because it is uneven; it is beautiful because its unevenness records the moment of its making. The fingerprint in the clay is not an error — it is a signature.',
            'The Shokunin — the Japanese master craftsperson — spends decades perfecting a single discipline. Not to achieve perfection, but to transcend self-consciousness. When a ceramicist has thrown ten thousand bowls, they are no longer thinking about how to throw a bowl. The practice has passed through thought into presence. What they make carries that presence.',
            'At Keiro, we work with craftspeople who have this relationship with their materials. They do not supply us with products. They continue a practice that has its own momentum, its own logic, its own beauty. We simply try to share it, and in some small way, help it continue.',
        ],
    },
    {
        id: 'against-the-rush',
        issue: 'No. 03',
        category: 'Slow Living',
        date: 'December 2025',
        readTime: '7 min read',
        image: '/collection-4.jpg',
        title: 'Against the Rush',
        subtitle: 'In defence of doing one thing at a time, slowly',
        excerpt:
            'We have built an entire culture around speed. Faster shipping. Faster communication. Faster everything. This pace has real benefits, but it carries hidden costs — most of them paid in the currency of attention, which is the one resource that cannot be replenished by any upgrade.',
        body: [
            'There is a word in Italian — "dolce far niente" — that means the sweetness of doing nothing. It is in many ways untranslatable, not because it is a complicated idea, but because the concept is so foreign to the modern anglophone world that we have never needed a word for it. We are too busy to be doing nothing. We are too efficient to be sweet.',
            'The slow living movement (if it can be called that) is a response to this condition. It is not nostalgic for a pre-modern world that was difficult and short. It is a proposal that speed, applied indiscriminately to everything, is actually a form of imprecision — that doing things at the right pace, rather than the fastest pace, produces better outcomes and better experiences.',
            'Consider the morning cup of tea. You can make it in two minutes with a teabag and a kettle. Or you can spend ten minutes on it — selecting leaves, heating water to the right temperature, warming the pot, watching the colour develop. Both cups of tea technically accomplish the same thing. But only one of them is a ritual. Only one of them starts the day with full presence.',
            'The objects of slow living are not luxury goods in the conventional sense. They are not expensive so that you can feel rich. They are precise so that you can feel present. A hinoki bath tray is not the most practical object in the world. It asks you to slow down. To notice the grain of the wood. To let the bath be an event rather than a chore. That is its function. That is its value.',
        ],
    },
];

const ArticleCard = ({ article, index, featured = false }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.15 });

    if (featured) {
        // Large featured layout for the first article
        return (
            <motion.article
                ref={ref}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="grid lg:grid-cols-2 gap-0 border-b"
                style={{ borderColor: 'rgba(26,26,26,0.1)', marginBottom: 0 }}
            >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                    <motion.img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.04 }}
                        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                    />
                    <div
                        className="absolute top-6 left-6 px-3 py-1"
                        style={{
                            backgroundColor: '#8A9E85',
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.6rem',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: '#ffffff',
                            fontWeight: 400,
                        }}
                    >
                        Featured
                    </div>
                </div>

                {/* Content */}
                <div
                    className="flex flex-col justify-center px-10 lg:px-16 py-12"
                    style={{ backgroundColor: '#FFFFFF' }}
                >
                    <div className="flex items-center gap-4 mb-6">
                        <span style={{
                            fontFamily: 'Cormorant Garamond, serif',
                            color: '#8A9E85',
                            fontSize: '0.85rem',
                            fontStyle: 'italic',
                        }}>{article.issue}</span>
                        <span style={{ width: 24, height: 1, backgroundColor: 'rgba(26,26,26,0.2)' }} />
                        <span style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.65rem',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: 'rgba(26,26,26,0.4)',
                            fontWeight: 300,
                        }}>{article.category}</span>
                    </div>

                    <h2 style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 400,
                        fontSize: 'clamp(2rem, 3vw, 3rem)',
                        color: '#1A1A1A',
                        lineHeight: 1.1,
                        margin: '0 0 10px',
                    }}>
                        {article.title}
                    </h2>
                    <p style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 300,
                        fontStyle: 'italic',
                        fontSize: '1.15rem',
                        color: 'rgba(26,26,26,0.55)',
                        margin: '0 0 24px',
                        lineHeight: 1.5,
                    }}>
                        {article.subtitle}
                    </p>
                    <p style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.88rem',
                        lineHeight: 1.9,
                        color: 'rgba(26,26,26,0.6)',
                        margin: '0 0 32px',
                    }}>
                        {article.excerpt}
                    </p>

                    <ArticleBody body={article.body} />

                    <div className="flex items-center gap-6 mt-8 pt-6 border-t" style={{ borderColor: 'rgba(26,26,26,0.08)' }}>
                        <span style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.7rem',
                            color: 'rgba(26,26,26,0.35)',
                            fontWeight: 300,
                            letterSpacing: '0.05em',
                        }}>{article.date} · {article.readTime}</span>
                    </div>
                </div>
            </motion.article>
        );
    }

    // Standard two-column card
    return (
        <motion.article
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col"
            style={{ borderTop: '1px solid rgba(26,26,26,0.08)' }}
        >
            {/* Image */}
            <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <motion.img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
            </div>

            {/* Content */}
            <div className="pt-8 pb-12 flex-1 flex flex-col">
                <div className="flex items-center gap-4 mb-5">
                    <span style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        color: '#8A9E85',
                        fontSize: '0.85rem',
                        fontStyle: 'italic',
                    }}>{article.issue}</span>
                    <span style={{ width: 20, height: 1, backgroundColor: 'rgba(26,26,26,0.2)' }} />
                    <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.6rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'rgba(26,26,26,0.4)',
                        fontWeight: 300,
                    }}>{article.category}</span>
                </div>

                <h3 style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontWeight: 400,
                    fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
                    color: '#1A1A1A',
                    lineHeight: 1.15,
                    margin: '0 0 8px',
                }}>
                    {article.title}
                </h3>
                <p style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontWeight: 300,
                    fontStyle: 'italic',
                    fontSize: '1rem',
                    color: 'rgba(26,26,26,0.5)',
                    margin: '0 0 18px',
                    lineHeight: 1.5,
                }}>
                    {article.subtitle}
                </p>
                <p style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontSize: '0.85rem',
                    lineHeight: 1.9,
                    color: 'rgba(26,26,26,0.55)',
                    margin: '0 0 24px',
                    flex: 1,
                }}>
                    {article.excerpt}
                </p>

                <ArticleBody body={article.body} />

                <div className="flex items-center justify-between mt-6 pt-5 border-t" style={{ borderColor: 'rgba(26,26,26,0.08)' }}>
                    <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.68rem',
                        color: 'rgba(26,26,26,0.35)',
                        fontWeight: 300,
                    }}>{article.date} · {article.readTime}</span>
                </div>
            </div>
        </motion.article>
    );
};

/**
 * Inline article body — rendered directly on the journal page
 * to give each article a full editorial feel.
 */
const ArticleBody = ({ body }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.05 });

    return (
        <div ref={ref}>
            {body.map((paragraph, i) => (
                <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.9, delay: i * 0.08 }}
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.88rem',
                        lineHeight: 1.95,
                        color: 'rgba(26,26,26,0.62)',
                        margin: '0 0 18px',
                    }}
                >
                    {paragraph}
                </motion.p>
            ))}
        </div>
    );
};

const JournalPage = () => {
    const [featured, ...rest] = articles;

    return (
        <div style={{ backgroundColor: '#F5F0EB' }}>
            <PageHero
                eyebrow="The Journal"
                title={<>Words on<br /><em>living well.</em></>}
                subtitle="Essays on minimalism, Japanese craft, and the art of slow living. Published when we have something worth saying."
            />

            {/* Featured article */}
            <section style={{ backgroundColor: '#F5F0EB' }}>
                <div className="max-w-7xl mx-auto px-8 lg:px-16 py-12 pb-0">
                    <p style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.65rem',
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        color: 'rgba(26,26,26,0.35)',
                        marginBottom: 20,
                    }}>
                        Latest Essay
                    </p>
                </div>
                <div className="max-w-7xl mx-auto px-8 lg:px-16 pb-0">
                    <ArticleCard article={featured} index={0} featured />
                </div>
            </section>

            {/* Rest of articles */}
            <section className="py-16 px-8 lg:px-16" style={{ backgroundColor: '#F5F0EB' }}>
                <div className="max-w-7xl mx-auto">
                    <p style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.65rem',
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        color: 'rgba(26,26,26,0.35)',
                        marginBottom: 24,
                    }}>
                        More from the Journal
                    </p>
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-0">
                        {rest.map((article, i) => (
                            <ArticleCard key={article.id} article={article} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Sign-off */}
            <section
                className="py-20 px-8 lg:px-16 text-center"
                style={{ backgroundColor: '#1A1A1A' }}
            >
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 300,
                        fontStyle: 'italic',
                        fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
                        color: 'rgba(255,255,255,0.7)',
                        margin: '0 auto 24px',
                        maxWidth: 600,
                        lineHeight: 1.5,
                    }}
                >
                    "The simplest questions are the most profound."
                </motion.p>
                <p style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#8A9E85',
                }}>
                    — Richard Bach
                </p>
            </section>
        </div>
    );
};

export default JournalPage;
