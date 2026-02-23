export function NewsletterSection() {
  return (
    <section className="px-6 py-24 lg:px-12 lg:py-32 bg-foreground">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-[10px] tracking-[0.3em] text-primary-foreground/50 mb-6 font-[var(--font-inter)] uppercase">
          Newsletter
        </p>
        <h2 className="text-3xl lg:text-4xl font-light text-primary-foreground tracking-wide mb-4">
          Stay Inspired
        </h2>
        <p className="text-sm text-primary-foreground/50 leading-relaxed mb-10 font-[var(--font-inter)] font-light">
          Be the first to discover new arrivals, exclusive offers,
          and editorial stories delivered straight to your inbox.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 bg-transparent border-b border-primary-foreground/20 text-primary-foreground text-xs tracking-wider px-0 py-3 placeholder:text-primary-foreground/30 focus:outline-none focus:border-primary-foreground/60 transition-colors font-[var(--font-inter)]"
            aria-label="Email address"
          />
          <button
            type="submit"
            className="text-xs tracking-[0.2em] text-foreground bg-primary-foreground px-8 py-3 hover:bg-primary-foreground/90 transition-colors font-[var(--font-inter)]"
          >
            SUBSCRIBE
          </button>
        </form>
      </div>
    </section>
  )
}
