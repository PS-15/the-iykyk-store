import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import heroImage from './assets/brand/hero-campaign-v1.webp'
import signalKurta from './assets/products/signal-kurta-01.webp'
import axisOvershirt from './assets/products/axis-overshirt.webp'
import saffronCoord from './assets/products/saffron-line-coord.webp'
import afterglowDrape from './assets/products/afterglow-drape-set.webp'
import crimsonGarden from './assets/products/supplied/crimson-garden-set.webp'
import savannahStory from './assets/products/supplied/savannah-story-set.webp'
import earthlineSet from './assets/products/supplied/earthline-kurta-set.webp'
import blushThread from './assets/products/supplied/blush-thread-set.webp'
import indigoScript from './assets/products/supplied/indigo-script-set.webp'
import palmlineResort from './assets/products/supplied/palmline-resort-set.webp'
import tracklineStreet from './assets/products/supplied/trackline-street-set.webp'
import alpineLounge from './assets/products/supplied/alpine-lounge-set.webp'
import lilacPeacock from './assets/products/supplied/lilac-peacock-kurta.webp'
import forestFable from './assets/products/supplied/forest-fable-kurta.webp'
import sandstoneBloom from './assets/products/supplied/sandstone-bloom-kurta.webp'
import midnightProcession from './assets/products/supplied/midnight-procession-kurta.webp'
import ivoryMeadow from './assets/products/supplied/ivory-meadow-kurta.webp'
import maroonArchive from './assets/products/supplied/maroon-archive-kurta.webp'
import desertGlyph from './assets/products/supplied/desert-glyph-kurta.webp'

const links = [
  ['NEW DROP', '#drop'],
  ['WOMEN', '#women'],
  ['MEN', '#men'],
  ['STORY', '#story'],
  ['STORE', '#collection'],
]

const products = [
  {
    number: '01', audience: 'MEN', name: 'Signal Kurta 01', value: 3490, image: signalKurta, anchor: 'men',
    material: 'Cotton-linen slub', fit: 'Relaxed asymmetric', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'An off-centre wrap line and measured saffron stitching turn a familiar kurta into a sharper everyday signal.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '02', audience: 'MEN', name: 'Axis Overshirt', value: 4290, image: axisOvershirt,
    material: 'Textured cotton twill', fit: 'Structured relaxed', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'A near-black overshirt mapped with restrained saffron geometry. Designed as a light layer with architectural presence.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '03', audience: 'WOMEN', name: 'Saffron Line Co-ord', value: 5990, image: saffronCoord, anchor: 'women',
    material: 'Cotton-linen blend', fit: 'Fluid wide-leg', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'An ivory two-piece cut with long asymmetric panels, precise pleats, and a single continuous saffron line.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    number: '04', audience: 'WOMEN', name: 'Afterglow Drape Set', value: 6490, image: afterglowDrape,
    material: 'Cotton-silk blend', fit: 'Sculpted drape', care: 'Dry clean recommended', origin: 'Made in India',
    detail: 'A near-black draped jacket with hand-guided threadwork, balanced by fluid ivory trousers and a quiet evening finish.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    number: '05', audience: 'MEN', name: 'Crimson Garden Set', value: 2990, image: crimsonGarden,
    material: 'Cotton poplin', fit: 'Relaxed co-ord', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'An ivory summer set punctuated by hand-drawn crimson botanicals and an easy straight-leg trouser.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '06', audience: 'MEN', name: 'Savannah Story Set', value: 3290, image: savannahStory,
    material: 'Cotton twill', fit: 'Relaxed co-ord', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'A narrative wildlife print composed across an airy ivory shirt and clean matching trousers.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '07', audience: 'MEN', name: 'Earthline Kurta Set', value: 2790, image: earthlineSet,
    material: 'Textured cotton', fit: 'Long relaxed', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'A grounded brown kurta with tactile surface work, balanced by fluid near-black trousers.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '08', audience: 'MEN', name: 'Blush Thread Set', value: 2690, image: blushThread,
    material: 'Cotton dobby', fit: 'Easy straight', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'Muted blush cotton shaped with fine tonal embroidery and a quietly festive finish.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '09', audience: 'MEN', name: 'Indigo Script Set', value: 2890, image: indigoScript,
    material: 'Cotton-linen', fit: 'Boxy short sleeve', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'Blue script-like threadwork moves across an ivory short-sleeve silhouette with graphic restraint.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '10', audience: 'MEN', name: 'Palmline Resort Set', value: 2990, image: palmlineResort,
    material: 'Breathable cotton', fit: 'Resort relaxed', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'An illustrated palm study gives this ivory resort shirt a slow, sunlit rhythm.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '11', audience: 'UNISEX', name: 'Trackline Street Set', value: 3490, image: tracklineStreet,
    material: 'Loopback cotton', fit: 'Oversized street', care: 'Machine wash cold', origin: 'Made in India',
    detail: 'Motorsport energy translated into an oversized ivory layer with bold racing graphics.', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '12', audience: 'UNISEX', name: 'Alpine Lounge Set', value: 3790, image: alpineLounge,
    material: 'Brushed cotton fleece', fit: 'Relaxed lounge', care: 'Machine wash cold', origin: 'Made in India',
    detail: 'A soft ivory lounge uniform carrying a minimal mountain signal from top to toe.', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '13', audience: 'MEN', name: 'Lilac Peacock Kurta', value: 2490, image: lilacPeacock,
    material: 'Slub cotton', fit: 'Classic straight', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'A powder-lilac kurta centred by a vivid peacock composition and delicate botanical marks.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '14', audience: 'MEN', name: 'Forest Fable Kurta', value: 2590, image: forestFable,
    material: 'Cotton-linen', fit: 'Classic straight', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'An ivory kurta illustrated with a quiet deer-and-woodland scene in earthy ink.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '15', audience: 'MEN', name: 'Sandstone Bloom Kurta', value: 2690, image: sandstoneBloom,
    material: 'Textured cotton', fit: 'Classic straight', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'Warm sandstone cotton carrying an oversized botanical study in a pared-back tonal palette.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '16', audience: 'MEN', name: 'Midnight Procession Kurta', value: 2790, image: midnightProcession,
    material: 'Cotton twill', fit: 'Structured straight', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'A near-black canvas crossed by a burnt-orange procession for after-dark impact.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '17', audience: 'MEN', name: 'Ivory Meadow Kurta', value: 2690, image: ivoryMeadow,
    material: 'Cotton-linen', fit: 'Easy straight', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'A soft ivory base scattered with restrained meadow florals and fine linear detailing.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '18', audience: 'MEN', name: 'Maroon Archive Kurta', value: 2890, image: maroonArchive,
    material: 'Slub cotton', fit: 'Classic straight', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'Deep maroon cloth animated by an archival elephant motif and graphic border rhythm.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    number: '19', audience: 'MEN', name: 'Desert Glyph Kurta', value: 2690, image: desertGlyph,
    material: 'Textured cotton', fit: 'Relaxed straight', care: 'Cold gentle wash', origin: 'Made in India',
    detail: 'Terracotta and sage geometry arranged over ivory in a modern desert-inspired pattern.', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
].map((product) => ({ ...product, price: `₹${product.value.toLocaleString('en-IN')}` }))

function SiteIntro({ onComplete }) {
  const [releasing, setReleasing] = useState(false)

  useEffect(() => {
    document.body.classList.add('intro-is-running')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      const finishNow = window.setTimeout(() => {
        document.body.classList.remove('intro-is-running')
        onComplete()
      }, 80)
      return () => {
        window.clearTimeout(finishNow)
        document.body.classList.remove('intro-is-running')
      }
    }

    const release = window.setTimeout(() => setReleasing(true), 1850)
    const finish = window.setTimeout(() => {
      document.body.classList.remove('intro-is-running')
      onComplete()
    }, 2750)
    return () => {
      window.clearTimeout(release)
      window.clearTimeout(finish)
      document.body.classList.remove('intro-is-running')
    }
  }, [onComplete])

  return (
    <div className={`site-intro ${releasing ? 'is-releasing' : ''}`} role="dialog" aria-modal="true" aria-label="THE IYKYK STORE introduction">
      <div className="intro-curtain intro-curtain--left" aria-hidden="true" />
      <div className="intro-curtain intro-curtain--right" aria-hidden="true" />

      <div className="intro-content" aria-hidden="true">
        <span className="intro-overline">THE</span>
        <strong className="intro-name">
          {'IYKYK'.split('').map((letter, index) => <i style={{ '--intro-letter': index }} key={`${letter}-${index}`}>{letter}</i>)}
        </strong>
        <span className="intro-overline intro-overline--store">STORE</span>
        <span className="intro-diamond" />
      </div>

      <div className="intro-status" aria-hidden="true">
        <span>DROP 001</span>
        <div><i /></div>
        <span>ACQUIRING SIGNAL</span>
      </div>

      <button className="intro-skip" type="button" onClick={onComplete}>SKIP INTRO</button>
    </div>
  )
}

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="THE IYKYK STORE home">
      <span className="wordmark__side-mask" aria-hidden="true"><span className="wordmark__the">THE</span></span>
      <span className="wordmark__core" aria-hidden="true">
        {'IYKYK'.split('').map((letter, index) => (
          <span className="wordmark__letter" style={{ '--letter-index': index }} key={`${letter}-${index}`}>{letter}</span>
        ))}
      </span>
      <span className="wordmark__side-mask wordmark__side-mask--store" aria-hidden="true"><span className="wordmark__store">STORE</span></span>
    </a>
  )
}

function UtilitySignal() {
  return (
    <div className="utility-signal" aria-label="Store information">
      <span>DROP 001 IS LIVE</span><i />
      <span>MADE IN INDIA</span><i />
      <span>SIZE SUPPORT AVAILABLE</span>
    </div>
  )
}

function Navigation({ bagCount, wishlistCount, onOpenBag, onOpenSearch }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen)
    return () => document.body.classList.remove('menu-is-open')
  }, [menuOpen])

  return (
    <>
      <UtilitySignal />
      <header className="nav-shell">
        <Wordmark />

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
        </nav>

        <div className="nav-actions">
          <button className="text-action" type="button" aria-label="Search products" onClick={onOpenSearch}>SEARCH</button>
          <span className="wishlist-count" aria-label={`${wishlistCount} saved pieces`}>SAVED ({wishlistCount})</span>
          <button className="bag-action" type="button" aria-label={`Open shopping bag, ${bagCount} items`} onClick={onOpenBag}>
            BAG <span aria-hidden="true">({bagCount})</span>
          </button>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span /><span />
          </button>
        </div>

        <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} id="mobile-menu" aria-hidden={!menuOpen}>
          <nav aria-label="Mobile navigation">
            {links.map(([label, href], index) => (
              <a href={href} key={label} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{label}</a>
            ))}
          </nav>
          <div className="mobile-menu__commerce">
            <button type="button" onClick={() => { setMenuOpen(false); onOpenSearch() }}>SEARCH THE DROP</button>
            <button type="button" onClick={() => { setMenuOpen(false); onOpenBag() }}>BAG ({bagCount})</button>
          </div>
          <p>Modern Indian silhouettes.<br />Pune · India</p>
        </div>
      </header>
    </>
  )
}

function Hero({ bagCount, wishlistCount, onOpenBag, onOpenSearch, onOpenProduct, onToggleWishlist, wishlist }) {
  const heroRef = useRef(null)
  const headlineRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined
    const onScroll = () => {
      const progress = Math.min(window.scrollY / Math.max(hero.offsetHeight, 1), 1)
      hero.style.setProperty('--scroll-progress', progress.toFixed(3))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const onPointerMove = (event) => {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
    event.currentTarget.style.setProperty('--pointer-x', x.toFixed(3))
    event.currentTarget.style.setProperty('--pointer-y', y.toFixed(3))
    const headline = headlineRef.current
    if (!headline) return
    const titleBounds = headline.getBoundingClientRect()
    const outsideX = Math.max(titleBounds.left - event.clientX, 0, event.clientX - titleBounds.right)
    const outsideY = Math.max(titleBounds.top - event.clientY, 0, event.clientY - titleBounds.bottom)
    const proximity = Math.max(0, 1 - Math.hypot(outsideX, outsideY) / 180)
    const titleX = Math.max(-1, Math.min(1, (event.clientX - (titleBounds.left + titleBounds.width / 2)) / (titleBounds.width / 2)))
    const titleY = Math.max(-1, Math.min(1, (event.clientY - (titleBounds.top + titleBounds.height / 2)) / (titleBounds.height / 2)))
    const shiftX = titleX * 14 * proximity
    const shiftY = titleY * 7 * proximity
    headline.style.setProperty('--title-shift-x', `${shiftX.toFixed(2)}px`)
    headline.style.setProperty('--title-shift-y', `${shiftY.toFixed(2)}px`)
    headline.style.setProperty('--title-shift-x-reverse', `${(-shiftX * 0.7).toFixed(2)}px`)
    headline.style.setProperty('--title-shift-y-reverse', `${(-shiftY * 0.45).toFixed(2)}px`)
    headline.style.setProperty('--title-tilt', `${(titleX * 0.65 * proximity).toFixed(2)}deg`)
    headline.style.setProperty('--title-tilt-reverse', `${(-titleX * 0.45 * proximity).toFixed(2)}deg`)
  }

  const resetHeadlineMotion = () => {
    const headline = headlineRef.current
    if (!headline) return
    ;['--title-shift-x', '--title-shift-y', '--title-shift-x-reverse', '--title-shift-y-reverse'].forEach((name) => headline.style.setProperty(name, '0px'))
    ;['--title-tilt', '--title-tilt-reverse'].forEach((name) => headline.style.setProperty(name, '0deg'))
  }

  return (
    <main id="top">
      <section className="hero" ref={heroRef} onPointerMove={onPointerMove} onPointerLeave={resetHeadlineMotion} aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true">
          <img src={heroImage} alt="" />
          <div className="reveal-panel reveal-panel--one" /><div className="reveal-panel reveal-panel--two" /><div className="reveal-panel reveal-panel--three" />
        </div>

        <Navigation bagCount={bagCount} wishlistCount={wishlistCount} onOpenBag={onOpenBag} onOpenSearch={onOpenSearch} />

        <div className="hero-copy">
          <div className="eyebrow reveal-item"><span>THE FIRST SIGNAL</span><span>DROP 001</span></div>
          <h1 id="hero-title" ref={headlineRef}>
            <span className="headline-mask"><span>NOT A TREND.</span></span>
            <span className="headline-mask headline-mask--accent"><span>A SIGNAL.</span></span>
          </h1>
          <p className="hero-intro reveal-item">Modern Indian silhouettes for those who already know.</p>
          <div className="hero-actions reveal-item">
            <a className="primary-cta" href="#drop"><span>SHOP THE DROP</span><span className="cta-arrow" aria-hidden="true">{'↗'}</span></a>
            <div className="text-links"><a href="#women">EXPLORE WOMEN</a><a href="#men">EXPLORE MEN</a></div>
          </div>
        </div>

        <a className="next-signal reveal-item" href="#early-access" aria-label="Join early access for Drop 002">
          <span>NEXT SIGNAL</span>
          <strong>DROP 002</strong>
          <small>EARLY ACCESS · PUNE</small>
          <b aria-hidden="true">↗</b>
        </a>

        <div className="collection-index" aria-hidden="true"><span>01</span><i /><span>04</span></div>
        <a className="scroll-cue" href="#drop" aria-label="Scroll to Drop 001"><span>SCROLL TO DISCOVER</span><i /></a>
      </section>

      <FeaturedDrop onOpenProduct={onOpenProduct} onToggleWishlist={onToggleWishlist} wishlist={wishlist} />
      <CompleteCollection onOpenProduct={onOpenProduct} onToggleWishlist={onToggleWishlist} wishlist={wishlist} />
      <CommerceConfidence />
      <EditorialWorld />
      <SiteFooter />
    </main>
  )
}

function FeaturedDrop({ onOpenProduct, onToggleWishlist, wishlist }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const items = section.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.14 })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="featured-drop" id="drop" ref={sectionRef} aria-labelledby="drop-title">
      <div className="drop-intro" data-reveal>
        <div className="drop-kicker"><span>DROP 001</span><span>THE FIRST SIGNAL</span></div>
        <h2 id="drop-title">NINETEEN PIECES.<br /><em>ONE FREQUENCY.</em></h2>
        <p>A complete first chapter cut between structure and movement. Made in India, for everywhere after.</p>
      </div>

      <div className="commerce-proof" data-reveal aria-label="Collection information">
        <span><b>19</b> PIECE CATALOGUE</span><i /><span><b>01</b> LIMITED FIRST RUN</span><i /><span>PRICES INCLUDE TAXES</span>
      </div>

      <div className="product-editorial" aria-label="Drop 001 featured products">
        {products.slice(0, 4).map((product, index) => {
          const isSaved = wishlist.includes(product.number)
          return (
            <article className={`product-story product-story--${index + 1}`} id={product.anchor} key={product.name} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
              <button className="product-story__open" type="button" onClick={() => onOpenProduct(product)} aria-label={`View ${product.name}`}>
                <div className="product-story__image">
                  <img src={product.image} alt={`${product.name}, ${product.audience.toLowerCase()} contemporary Indian fashion`} loading="lazy" />
                  <span className="product-story__number" aria-hidden="true">/{product.number}</span>
                  <span className="product-story__signal" aria-hidden="true" />
                  <span className="product-story__view">VIEW PIECE <b aria-hidden="true">{'↗'}</b></span>
                </div>
                <div className="product-story__meta">
                  <div><span>{product.audience} · DROP 001</span><h3>{product.name}</h3><small>{product.material} · {product.fit}</small></div>
                  <p>{product.price}</p>
                </div>
              </button>
              <button className={`product-wishlist ${isSaved ? 'is-saved' : ''}`} type="button" onClick={() => onToggleWishlist(product)} aria-label={`${isSaved ? 'Remove' : 'Save'} ${product.name}`} aria-pressed={isSaved}>{isSaved ? '♥' : '♡'}</button>
            </article>
          )
        })}
      </div>

      <div className="drop-outro" data-reveal><p>Limited first run.</p><span>Designed to enter quietly.<br />Built to stay remembered.</span></div>
    </section>
  )
}

function CompleteCollection({ onOpenProduct, onToggleWishlist, wishlist }) {
  const sectionRef = useRef(null)
  const [audience, setAudience] = useState('ALL')
  const [sort, setSort] = useState('SIGNAL')

  const visibleProducts = useMemo(() => {
    const filtered = audience === 'ALL' ? [...products] : products.filter((product) => product.audience === audience)
    if (sort === 'LOW') return filtered.sort((a, b) => a.value - b.value)
    if (sort === 'HIGH') return filtered.sort((a, b) => b.value - a.value)
    return filtered.sort((a, b) => Number(a.number) - Number(b.number))
  }, [audience, sort])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const items = section.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.08 })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="complete-collection" id="collection" ref={sectionRef} aria-labelledby="collection-title">
      <header className="catalog-header" data-reveal>
        <span>THE FULL SIGNAL / 01—19</span>
        <h2 id="collection-title">EVERY PIECE.<br /><em>ONE PLACE.</em></h2>
        <p>The complete Drop 001 catalogue in one warm visual world. Filter by fit, compare prices, then open any piece for fabric, sizing and care.</p>
      </header>

      <div className="catalog-tools" data-reveal aria-label="Filter and sort products">
        <div className="catalog-filters" role="group" aria-label="Filter by collection">
          {['ALL', 'MEN', 'WOMEN', 'UNISEX'].map((item) => <button type="button" className={audience === item ? 'is-active' : ''} onClick={() => setAudience(item)} aria-pressed={audience === item} key={item}>{item}</button>)}
        </div>
        <label>ORDER
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
            <option value="SIGNAL">DROP ORDER</option>
            <option value="LOW">PRICE: LOW TO HIGH</option>
            <option value="HIGH">PRICE: HIGH TO LOW</option>
          </select>
        </label>
        <span>{visibleProducts.length.toString().padStart(2, '0')} PIECES</span>
      </div>

      <div className="catalog-grid" aria-label="Complete Drop 001 product catalogue">
        {visibleProducts.map((product, index) => {
          const isSaved = wishlist.includes(product.number)
          return (
            <article className="catalog-card is-visible" key={product.name} style={{ '--reveal-delay': `${(index % 3) * 70}ms` }}>
              <button className="catalog-card__open" type="button" onClick={() => onOpenProduct(product)} aria-label={`View ${product.name}`}>
                <div className="catalog-card__image">
                  <img src={product.image} alt={`${product.name}, ${product.audience.toLowerCase()} contemporary Indian fashion`} loading="lazy" />
                  <span aria-hidden="true">/{product.number}</span>
                  <b>VIEW PIECE <i aria-hidden="true">↗</i></b>
                </div>
                <div className="catalog-card__meta">
                  <small>{product.audience} · DROP 001</small>
                  <h3>{product.name}</h3>
                  <p>{product.material} · {product.fit}</p>
                  <strong>{product.price}</strong>
                </div>
              </button>
              <button className={`product-wishlist catalog-card__wishlist ${isSaved ? 'is-saved' : ''}`} type="button" onClick={() => onToggleWishlist(product)} aria-label={`${isSaved ? 'Remove' : 'Save'} ${product.name}`} aria-pressed={isSaved}>{isSaved ? '♥' : '♡'}</button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function CommerceConfidence() {
  const sectionRef = useRef(null)
  const promises = [
    ['01', 'MADE WITH CONTEXT', 'Every piece identifies its material, fit, care and Indian origin before you choose a size.'],
    ['02', 'NO FAKE PRESSURE', 'No invented reviews, countdowns, crossed-out prices or low-stock theatre. Just the piece and what is known.'],
    ['03', 'SIZE SUPPORT', 'Unsure about fit? Ask a human before ordering and request the garment measurements you need.'],
    ['04', 'SMALL-BATCH INTENT', 'A focused first drop built around fewer, more memorable silhouettes—not endless marketplace noise.'],
  ]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const items = section.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.12 })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="commerce-confidence" id="confidence" ref={sectionRef} aria-labelledby="confidence-title">
      <div className="confidence-heading" data-reveal>
        <span>THE NO-NOISE PROMISE</span>
        <h2 id="confidence-title">CONFIDENCE,<br /><em>WITHOUT THE CLUTTER.</em></h2>
        <p>The useful reassurance of a major store, delivered with the restraint of an independent label.</p>
      </div>
      <div className="confidence-grid">
        {promises.map(([number, title, copy]) => <article key={number} data-reveal><span>/{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
      <a className="size-support-link" href="mailto:hello@theiykykstore.com?subject=IYKYK%20Size%20Support">ASK FOR SIZE SUPPORT <b aria-hidden="true">↗</b></a>
    </section>
  )
}

function EditorialWorld() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const items = section.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.13 })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="editorial-world" id="story" ref={sectionRef} aria-labelledby="story-title">
      <div className="kinetic-rail" aria-hidden="true">
        <div>THE FIRST SIGNAL · MADE IN INDIA · DROP 001 · THE FIRST SIGNAL · MADE IN INDIA · DROP 001 · </div>
      </div>

      <div className="world-intro" data-reveal>
        <span>OFF THE ALGORITHM / 2026</span>
        <h2 id="story-title">CLOTHES FOR<br /><em>THE INNER CIRCLE.</em></h2>
        <p>Not designed for everyone. Designed for the people who notice the cut, the line, and what is left unsaid.</p>
      </div>

      <figure className="world-frame world-frame--lead" data-reveal>
        <div className="world-frame__media"><img src={signalKurta} alt="Signal Kurta 01 editorial portrait" loading="lazy" /><span aria-hidden="true">IYKYK / 01</span></div>
        <figcaption><b>PUNE · DROP 001</b><span>A familiar silhouette, recoded.</span></figcaption>
      </figure>

      <div className="founder-note" data-reveal>
        <span>A MESSAGE FROM IYKYK</span>
        <blockquote>“We are not here to make more noise. We are here to make the right people look twice.”</blockquote>
        <div className="signal-signature" aria-label="Signed IYKYK">iykyk</div>
      </div>

      <figure className="world-frame world-frame--secondary" data-reveal>
        <div className="world-frame__media"><img src={afterglowDrape} alt="Afterglow Drape Set editorial portrait" loading="lazy" /><span aria-hidden="true">IYKYK / 04</span></div>
        <figcaption><b>AFTER DARK · 2026</b><span>Movement, held in a single line.</span></figcaption>
      </figure>

      <div className="legacy-statement" data-reveal>
        <span>OUR DIRECTION</span>
        <p>PROGRESS ISN’T MORE.<br />IT’S <em>MORE INTENTIONAL.</em></p>
        <small>ON THE BODY. OFF THE FEED.</small>
      </div>

      <div className="early-access" id="early-access" data-reveal>
        <div><span>NEXT SIGNAL</span><h3>DROP 002</h3></div>
        <p>Private first look, size support, and release access before the public drop.</p>
        <a href="mailto:hello@theiykykstore.com?subject=Drop%20002%20Early%20Access">REQUEST EARLY ACCESS <b aria-hidden="true">↗</b></a>
      </div>

      <div className="store-faq" id="faq" data-reveal>
        <div><span>BEFORE YOU ASK</span><h3>THE USEFUL<br />DETAILS.</h3><p>Clear answers now. Confirmed policies before the first paid order.</p></div>
        <div className="faq-list">
          <details><summary>Are prices inclusive of taxes?<b>+</b></summary><p>Yes. Every displayed product price includes applicable taxes. Shipping details are confirmed with an order request.</p></details>
          <details><summary>How do I choose my size?<b>+</b></summary><p>Start with your usual size and read the fit note on each product. For exact garment measurements, use the direct size-support link.</p></details>
          <details><summary>How does ordering work?<b>+</b></summary><p>Select a size, add the piece to your bag, then send an order request. The final availability, delivery details and payment step can be confirmed personally.</p></details>
          <details><summary>What about returns or exchanges?<b>+</b></summary><p>Eligibility and terms are confirmed with the order request, so the customer sees the applicable conditions before making payment.</p></details>
          <details><summary>Can I get early access?<b>+</b></summary><p>Yes. Use the Drop 002 early-access email link and the team can add you to the first-look list without a forced popup.</p></details>
        </div>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-mark" aria-hidden="true">IYKYK</div>
      <div className="footer-grid">
        <div><span>THE IYKYK STORE</span><p>Modern Indian silhouettes.<br />Pune · India</p></div>
        <div><span>FOLLOW THE SIGNAL</span><a href="https://instagram.com" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="https://pinterest.com" target="_blank" rel="noreferrer">PINTEREST ↗</a></div>
        <div><span>HELP & ENQUIRIES</span><a href="#faq">DELIVERY & RETURNS</a><a href="mailto:hello@theiykykstore.com?subject=IYKYK%20Size%20Support">SIZE SUPPORT ↗</a><a href="mailto:hello@theiykykstore.com">BUSINESS ENQUIRIES ↗</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 THE IYKYK STORE</span><a href="#top">BACK TO SIGNAL ↑</a></div>
    </footer>
  )
}

function OverlayShell({ label, onClose, children, className = '' }) {
  useEffect(() => {
    document.body.classList.add('commerce-is-open')
    const onKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { document.body.classList.remove('commerce-is-open'); window.removeEventListener('keydown', onKey) }
  }, [onClose])

  return (
    <div className={`commerce-overlay ${className}`} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="commerce-panel" role="dialog" aria-modal="true" aria-label={label}>
        <button className="panel-close" type="button" onClick={onClose} aria-label={`Close ${label}`}><span /> <span /></button>
        {children}
      </section>
    </div>
  )
}

function ProductDialog({ product, isSaved, onToggleWishlist, onAddToBag, onClose }) {
  const [size, setSize] = useState('')
  const [added, setAdded] = useState(false)
  const [fitNoteOpen, setFitNoteOpen] = useState(false)

  const add = () => {
    if (!size) return
    onAddToBag(product, size)
    setAdded(true)
  }

  return (
    <OverlayShell label={`${product.name} product details`} onClose={onClose} className="product-overlay">
      <div className="product-preview">
        <div className="product-preview__visual">
          <img src={product.image} alt={`${product.name} full look`} />
          <span>DROP 001 / {product.number}</span>
        </div>
        <div className="product-preview__details">
          <div className="product-preview__eyebrow">{product.audience} · LIMITED FIRST RUN</div>
          <h2>{product.name}</h2>
          <div className="product-preview__price"><strong>{product.price}</strong><span>Price includes taxes</span></div>
          <p className="product-preview__copy">{product.detail}</p>

          <div className="size-picker">
            <div><b>SELECT SIZE</b><button type="button" aria-expanded={fitNoteOpen} onClick={() => setFitNoteOpen((value) => !value)}>SIZE & FIT GUIDE</button></div>
            <div role="radiogroup" aria-label="Select size">
              {product.sizes.map((item) => <button type="button" role="radio" aria-checked={size === item} className={size === item ? 'is-selected' : ''} onClick={() => { setSize(item); setAdded(false) }} key={item}>{item}</button>)}
            </div>
            {fitNoteOpen && <div className="fit-note"><b>{product.fit.toUpperCase()} FIT</b><p>Choose your usual size for the intended silhouette. Ask size support for exact garment measurements before ordering.</p><a href={`mailto:hello@theiykykstore.com?subject=Size%20help%20for%20${encodeURIComponent(product.name)}`}>ASK FOR SIZE HELP ↗</a></div>}
            {!size && <small>Choose a size to add this piece.</small>}
          </div>

          <div className="product-preview__actions">
            <button className="add-to-bag" type="button" disabled={!size} onClick={add}>{added ? 'ADDED TO BAG' : 'ADD TO BAG'}</button>
            <button className={`save-piece ${isSaved ? 'is-saved' : ''}`} type="button" onClick={() => onToggleWishlist(product)} aria-pressed={isSaved}>{isSaved ? '♥ SAVED' : '♡ SAVE'}</button>
          </div>

          <dl className="product-specs">
            <div><dt>MATERIAL</dt><dd>{product.material}</dd></div>
            <div><dt>FIT</dt><dd>{product.fit}</dd></div>
            <div><dt>CARE</dt><dd>{product.care}</dd></div>
            <div><dt>ORIGIN</dt><dd>{product.origin}</dd></div>
          </dl>

          <div className="product-assurance"><span>SMALL-BATCH PIECE</span><span>SIZE SUPPORT AVAILABLE</span><span>PRICES INCLUDE TAXES</span><span>DIRECT ORDER REQUEST</span></div>
        </div>
      </div>
    </OverlayShell>
  )
}

function SearchPanel({ onClose, onOpenProduct }) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products.filter((product) => !needle || `${product.name} ${product.audience} ${product.material} ${product.fit}`.toLowerCase().includes(needle))
  }, [query])

  return (
    <OverlayShell label="Search the collection" onClose={onClose} className="search-overlay">
      <div className="search-panel">
        <p>FIND YOUR SIGNAL</p>
        <label htmlFor="collection-search">Search Drop 001</label>
        <input id="collection-search" type="search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try ‘women’, ‘ivory’ or ‘overshirt’" />
        <span>{results.length.toString().padStart(2, '0')} PIECES FOUND</span>
        <div className="search-results">
          {results.map((product) => (
            <button type="button" onClick={() => { onClose(); onOpenProduct(product) }} key={product.number}>
              <img src={product.image} alt="" /><span><small>{product.audience} / {product.number}</small><b>{product.name}</b><em>{product.price}</em></span>
            </button>
          ))}
        </div>
      </div>
    </OverlayShell>
  )
}

function BagPanel({ items, onRemove, onClose }) {
  const total = items.reduce((sum, item) => sum + item.product.value, 0)
  const orderSummary = items.map((item) => `${item.product.name} — Size ${item.size} — ${item.product.price}`).join('\n')
  const orderHref = `mailto:hello@theiykykstore.com?subject=${encodeURIComponent('IYKYK order request')}&body=${encodeURIComponent(`Hi IYKYK,\n\nI would like to request these pieces:\n\n${orderSummary}\n\nSubtotal: ₹${total.toLocaleString('en-IN')}\n\nPlease confirm availability, delivery and payment details.`)}`
  return (
    <OverlayShell label="Shopping bag" onClose={onClose} className="bag-overlay">
      <div className="bag-panel">
        <p>YOUR BAG</p><h2>{items.length ? `${items.length.toString().padStart(2, '0')} PIECES` : 'NO SIGNAL YET.'}</h2>
        {items.length === 0 ? (
          <div className="empty-bag"><span>The first drop is waiting.</span><button type="button" onClick={onClose}>EXPLORE DROP 001</button></div>
        ) : (
          <>
            <div className="bag-items">
              {items.map((item) => (
                <article key={item.id}><img src={item.product.image} alt="" /><div><small>{item.product.audience} / SIZE {item.size}</small><h3>{item.product.name}</h3><span>{item.product.price}</span><button type="button" onClick={() => onRemove(item.id)}>REMOVE</button></div></article>
              ))}
            </div>
            <div className="bag-total"><span>SUBTOTAL</span><b>₹{total.toLocaleString('en-IN')}</b></div>
            <p className="bag-note">Taxes included. Availability, delivery and payment details are confirmed before the order is final.</p>
            <a className="checkout-pending" href={orderHref}>REQUEST THIS ORDER ↗</a>
          </>
        )}
      </div>
    </OverlayShell>
  )
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [wishlist, setWishlist] = useState([])
  const [bag, setBag] = useState([])
  const completeIntro = useCallback(() => setIntroComplete(true), [])

  const toggleWishlist = (product) => setWishlist((current) => current.includes(product.number) ? current.filter((number) => number !== product.number) : [...current, product.number])
  const addToBag = (product, size) => setBag((current) => [...current, { id: `${product.number}-${size}-${Date.now()}`, product, size }])
  const openProduct = (product) => { setSearchOpen(false); setBagOpen(false); setSelectedProduct(product) }

  return (
    <div className={`site-shell ${introComplete ? '' : 'intro-running'}`}>
      {!introComplete && <SiteIntro onComplete={completeIntro} />}
      <div className="page-progress" aria-hidden="true"><i /></div>
      <Hero bagCount={bag.length} wishlistCount={wishlist.length} onOpenBag={() => setBagOpen(true)} onOpenSearch={() => setSearchOpen(true)} onOpenProduct={openProduct} onToggleWishlist={toggleWishlist} wishlist={wishlist} />
      {selectedProduct && <ProductDialog product={selectedProduct} isSaved={wishlist.includes(selectedProduct.number)} onToggleWishlist={toggleWishlist} onAddToBag={addToBag} onClose={() => setSelectedProduct(null)} />}
      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} onOpenProduct={openProduct} />}
      {bagOpen && <BagPanel items={bag} onRemove={(id) => setBag((current) => current.filter((item) => item.id !== id))} onClose={() => setBagOpen(false)} />}
    </div>
  )
}
