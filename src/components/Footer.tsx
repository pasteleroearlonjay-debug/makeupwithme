export default function Footer() {
  return (
    <footer className="bg-[#1a1715] text-brand-nude py-16 border-t border-brand-nude/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 text-center md:text-left">
          
          <div className="md:col-span-2 md:pr-12">
            <h3 className="font-display tracking-widest text-2xl mb-4 text-brand-nude">MAKE UP WITH ME</h3>
            <p className="text-brand-nude/50 font-light text-sm max-w-sm mx-auto md:mx-0 leading-relaxed mb-6">
              Luxury makeup artistry elevating your natural beauty with precision, passion, and premium products. Serving the Greater Los Angeles area and worldwide for destination events.
            </p>
          </div>

          <div className="md:col-span-1 border-t border-brand-nude/10 pt-8 md:pt-0 md:border-0">
            <h4 className="text-xs uppercase tracking-widest text-brand-nude/40 mb-6 font-medium">Explore</h4>
            <nav className="flex flex-col space-y-3 font-light text-sm">
              <a href="#about" className="text-brand-nude/70 hover:text-brand-accent transition-colors">About the Artist</a>
              <a href="#services" className="text-brand-nude/70 hover:text-brand-accent transition-colors">Services & Pricing</a>
              <a href="#portfolio" className="text-brand-nude/70 hover:text-brand-accent transition-colors">Portfolio Gallery</a>
              <a href="#faq" className="text-brand-nude/70 hover:text-brand-accent transition-colors">FAQ</a>
            </nav>
          </div>

          <div className="md:col-span-1 border-t border-brand-nude/10 pt-8 md:pt-0 md:border-0">
             <h4 className="text-xs uppercase tracking-widest text-brand-nude/40 mb-6 font-medium">Newsletter</h4>
             <p className="text-brand-nude/50 font-light text-sm mb-4">Subscribe for beauty tips, exclusive offers, and booking alerts.</p>
             <form className="flex flex-col sm:flex-row" onSubmit={(e) => e.preventDefault()}>
               <input 
                 type="email" 
                 placeholder="Your email address" 
                 className="w-full bg-brand-charcoal border border-brand-nude/20 rounded-t-sm sm:rounded-t-none sm:rounded-l-sm px-4 py-3 focus:outline-none focus:border-brand-accent text-sm transition-colors text-brand-nude"
               />
               <button className="bg-brand-accent text-white px-6 py-3 rounded-b-sm sm:rounded-b-none sm:rounded-r-sm tracking-widest uppercase text-xs hover:bg-[#b79580] transition-colors whitespace-nowrap mt-2 sm:mt-0">
                 Join
               </button>
             </form>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-brand-nude/10 flex flex-col md:flex-row items-center justify-between text-xs font-light text-brand-nude/40">
          <p>© {new Date().getFullYear()} Make Up With Me. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-nude transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-nude transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
