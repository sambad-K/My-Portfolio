with open('app/page.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the contact section start
contact_start = content.find('      <section id="contact"')
if contact_start == -1:
    print("Contact section not found")
else:
    # Find the end of contact section (next section or modal)
    modal_start = content.find('      {showImageModal && (', contact_start)
    
    # Get everything before contact section
    before_contact = content[:contact_start]
    
    # Get everything after the broken contact section
    after_broken = content[modal_start:]
    
    # Create the corrected contact section
    contact_section = '''      <section id="contact" className="mt-24 rounded-[2rem] border border-gray-200 bg-white px-8 py-12 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-start">
          <div>
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-blue-600">Contact</span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
              Let's turn your idea into production.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              I'm available for portfolio development, backend architecture, API design, and machine learning
              integrations that stay fast and readable.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {contactItems.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-[1.5rem] border border-gray-200 bg-gray-50 p-5 transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50"
                >
                  <div className="flex items-center gap-4 text-gray-900">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-100 text-blue-600 transition duration-200 group-hover:bg-blue-100">
                      {contact.icon}
                    </span>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-600">{contact.label}</p>
                      <p className="mt-1 text-sm leading-5 text-gray-600">{contact.value}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSendEmail} className="mt-8 lg:mt-0">
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="mt-2 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="your.email@example.com"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="mt-2 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900">
                  Message
                </label>
                <textarea
                  id="message"
                  placeholder="Your message here..."
                  rows={6}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="mt-2 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={emailStatus === 'loading'}
                className="w-full rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-blue-700 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {emailStatus === 'loading' ? 'Sending...' : emailStatus === 'success' ? 'Sent!' : 'Send Email'}
              </button>
              {emailStatus === 'error' && (
                <p className="text-sm text-red-600 font-semibold">Failed to send email. Please try again.</p>
              )}
            </div>
          </form>
        </div>
      </section>

'''
    
    # Reconstruct the file
    new_content = before_contact + contact_section + after_broken
    
    with open('app/page.tsx', 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print("File successfully reconstructed")
