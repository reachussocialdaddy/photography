
import React from 'react';
import FadeInView from '../components/FadeInView';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-brand-background">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <FadeInView direction="up">
            <span className="text-brand-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Inquiries</span>
            <h1 className="text-5xl md:text-7xl font-serif text-brand-dark mb-8 leading-tight">Begin Your Story <span className="text-brand-gold italic">With Us.</span></h1>
            <p className="text-brand-dark/60 text-lg leading-relaxed mb-12">
              Ready to create something extraordinary? Fill out the form or reach out directly via WhatsApp for urgent bookings. We respond to all inquiries within 24 hours.
            </p>
          </FadeInView>

          <div className="space-y-10">
            <FadeInView direction="up" delay={200} className="flex items-start space-x-6">
              <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <h4 className="font-bold text-brand-dark uppercase tracking-widest text-sm mb-1">Email Inquiries</h4>
                <p className="text-brand-dark/60">bookings@prateeksingh.com</p>
              </div>
            </FadeInView>

            <FadeInView direction="up" delay={400} className="flex items-start space-x-6">
              <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <h4 className="font-bold text-brand-dark uppercase tracking-widest text-sm mb-1">WhatsApp Direct</h4>
                <p className="text-brand-dark/60">+91 98765 43210</p>
                <button className="mt-2 text-brand-gold text-xs font-bold uppercase tracking-widest hover:underline">Chat with us</button>
              </div>
            </FadeInView>

            <FadeInView direction="up" delay={600} className="flex items-start space-x-6">
              <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div>
                <h4 className="font-bold text-brand-dark uppercase tracking-widest text-sm mb-1">Studio Presence</h4>
                <p className="text-brand-dark/60">New Delhi | Mumbai | London</p>
              </div>
            </FadeInView>
          </div>
        </div>

        <FadeInView direction="left" delay={300} className="bg-white p-10 md:p-16 rounded-3xl shadow-2xl border border-brand-grey/10">
          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/50">Full Name</label>
                <input type="text" className="w-full bg-brand-background border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-gold transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/50">Email Address</label>
                <input type="email" className="w-full bg-brand-background border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-gold transition-all" placeholder="john@example.com" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/50">Phone</label>
                <input type="tel" className="w-full bg-brand-background border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-gold transition-all" placeholder="+1 234 567 890" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/50">Shoot Type</label>
                <select className="w-full bg-brand-background border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-gold transition-all appearance-none cursor-pointer">
                  <option>Select a category</option>
                  <option>Portraits</option>
                  <option>Weddings</option>
                  <option>Architecture</option>
                  <option>Commercial</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/50">Shoot Date & Location</label>
              <input type="text" className="w-full bg-brand-background border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-gold transition-all" placeholder="e.g. June 2024, Amalfi Coast" />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/50">Message</label>
              <textarea rows={4} className="w-full bg-brand-background border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-gold transition-all" placeholder="Tell us more about your vision..."></textarea>
            </div>

            <button className="w-full py-5 bg-brand-dark text-white font-bold uppercase tracking-[0.2em] rounded-full text-sm hover:bg-brand-gold transition-all duration-500 shadow-xl mt-4">
              Send Booking Request
            </button>
            <p className="text-[10px] text-center text-brand-dark/40 italic">We value your privacy. Your details are safe with us.</p>
          </form>
        </FadeInView>
      </div>
    </div>
  );
};

export default Contact;
