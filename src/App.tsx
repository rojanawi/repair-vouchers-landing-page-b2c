import { Gift, Leaf, ShieldCheck, RefreshCw, Heart, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <header className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Leaf className="w-8 h-8 text-emerald-600" />
              <span className="text-2xl font-bold text-gray-900">RepairGift</span>
            </div>
            <div className="hidden md:flex gap-8 text-gray-700">
              <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">How It Works</a>
              <a href="#impact" className="hover:text-emerald-600 transition-colors">Impact</a>
              <a href="#faq" className="hover:text-emerald-600 transition-colors">FAQ</a>
            </div>
            <button className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
              Buy Now
            </button>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-emerald-700 font-medium mb-6 shadow-sm">
                <Sparkles className="w-4 h-4" />
                The Sustainable Gift That Keeps On Giving
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Give the Gift of Repair
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Eco-friendly vouchers for sustainable living. Help loved ones embrace the circular economy while making a real environmental impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-emerald-600 text-white px-8 py-4 rounded-lg hover:bg-emerald-700 transition-all font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                  Buy Voucher <ArrowRight className="w-5 h-5" />
                </button>
                <button className="bg-white text-gray-700 px-8 py-4 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-lg border-2 border-gray-200">
                  Learn More
                </button>
              </div>
              <div className="mt-10 flex items-center gap-8">
                <div>
                  <div className="text-3xl font-bold text-emerald-600">10k+</div>
                  <div className="text-sm text-gray-600">Vouchers Gifted</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-600">50 tons</div>
                  <div className="text-sm text-gray-600">CO₂ Saved</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-600">95%</div>
                  <div className="text-sm text-gray-600">Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-300">
                <div className="absolute -top-4 -right-4 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  Perfect Gift!
                </div>
                <div className="border-4 border-dashed border-emerald-200 rounded-xl p-8 text-center">
                  <Gift className="w-20 h-20 text-emerald-600 mx-auto mb-4" />
                  <div className="text-2xl font-bold text-gray-900 mb-2">Repair Voucher</div>
                  <div className="text-4xl font-bold text-emerald-600 mb-4">€50</div>
                  <div className="text-sm text-gray-600">Redeemable for any repair service</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Three simple steps to make a sustainable impact
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 text-center h-full">
                <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                  1
                </div>
                <Gift className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Purchase Voucher</h3>
                <p className="text-gray-600 leading-relaxed">
                  Choose your amount and buy a repair voucher for friends, family, or colleagues. Add a personalized message to make it special.
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                <ArrowRight className="w-8 h-8 text-emerald-300" />
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 text-center h-full">
                <div className="bg-teal-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                  2
                </div>
                <CheckCircle2 className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Register Credit</h3>
                <p className="text-gray-600 leading-relaxed">
                  Recipient registers the voucher code on our platform, instantly adding repair credit to their account.
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                <ArrowRight className="w-8 h-8 text-emerald-300" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 text-center">
              <div className="bg-cyan-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                3
              </div>
              <RefreshCw className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Get Reimbursed</h3>
              <p className="text-gray-600 leading-relaxed">
                Submit receipts for any repair work and get reimbursed quickly. It's that simple to support sustainability!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Purchase Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Choose Your Voucher</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Select the perfect amount or create a custom voucher
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[25, 50, 100, 200].map((amount, idx) => (
              <div key={amount} className={`bg-white rounded-2xl p-6 border-2 ${idx === 1 ? 'border-emerald-500 shadow-xl scale-105' : 'border-gray-200 hover:border-emerald-300'} transition-all cursor-pointer relative`}>
                {idx === 1 && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Popular
                  </div>
                )}
                <div className="text-center">
                  <div className="text-5xl font-bold text-gray-900 mb-2">€{amount}</div>
                  <div className="text-sm text-gray-600 mb-6">Repair Credit</div>
                  <ul className="text-left space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>Valid for any repair</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>12 months validity</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>Digital delivery</span>
                    </li>
                  </ul>
                  <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${idx === 1 ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors inline-flex items-center gap-2">
              Create Custom Amount <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Real Impact, Real Change
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Every repair voucher redeemed helps reduce CO₂ emissions by encouraging repair over replacement. Together, we're building a circular economy.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-emerald-100 rounded-full p-3 h-fit">
                    <Leaf className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2 text-lg">5kg CO₂ per Voucher</h3>
                    <p className="text-gray-600">Average carbon savings when choosing repair over replacement</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-cyan-100 rounded-full p-3 h-fit">
                    <RefreshCw className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2 text-lg">Circular Economy</h3>
                    <p className="text-gray-600">Support local repair shops and extend product lifecycles</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-teal-100 rounded-full p-3 h-fit">
                    <Heart className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2 text-lg">Community Impact</h3>
                    <p className="text-gray-600">Join thousands making conscious, sustainable choices</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 text-white">
              <h3 className="text-3xl font-bold mb-8">What Our Community Says</h3>
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <p className="mb-4 italic leading-relaxed">
                    "Best gift I've ever received! Used it to repair my laptop instead of buying new. Felt great doing something good for the planet."
                  </p>
                  <div className="font-semibold">— Sarah M.</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <p className="mb-4 italic leading-relaxed">
                    "Our company gives these as employee rewards. It's meaningful, practical, and aligns with our sustainability values."
                  </p>
                  <div className="font-semibold">— Tech Corp HR</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted & Secure</h2>
            <p className="text-xl text-gray-600">Your peace of mind is our priority</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <ShieldCheck className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Secure Payments</h3>
              <p className="text-gray-600 text-sm">Bank-level encryption for all transactions</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Easy Redemption</h3>
              <p className="text-gray-600 text-sm">Simple, hassle-free process for recipients</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <Heart className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Dedicated Support</h3>
              <p className="text-gray-600 text-sm">Here to help buyers and recipients anytime</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How long are vouchers valid?",
                a: "All vouchers are valid for 12 months from the date of purchase."
              },
              {
                q: "What repairs are covered?",
                a: "Any repair service! Electronics, appliances, clothing, shoes, furniture – if it's a repair, it's covered."
              },
              {
                q: "How does the recipient redeem it?",
                a: "Simply register the voucher code on our platform, get the item repaired, then upload the receipt for quick reimbursement."
              },
              {
                q: "Can I buy vouchers in bulk?",
                a: "Yes! Contact us for corporate bulk orders and custom amounts for employee rewards or client gifts."
              },
              {
                q: "Is the voucher transferable?",
                a: "Once registered, vouchers are tied to the recipient's account and cannot be transferred."
              }
            ].map((faq, idx) => (
              <details key={idx} className="bg-gray-50 rounded-lg p-6 cursor-pointer hover:bg-gray-100 transition-colors group">
                <summary className="font-semibold text-gray-900 text-lg flex justify-between items-center">
                  {faq.q}
                  <ArrowRight className="w-5 h-5 text-emerald-600 transform group-open:rotate-90 transition-transform" />
                </summary>
                <p className="mt-4 text-gray-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Make an Impact?
          </h2>
          <p className="text-xl text-emerald-50 mb-10 leading-relaxed">
            Join thousands choosing sustainable gifting. Every repair voucher helps build a greener future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-emerald-600 px-10 py-4 rounded-lg hover:bg-emerald-50 transition-colors font-bold text-lg shadow-xl flex items-center justify-center gap-2">
              Buy Voucher Now <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-emerald-700 text-white px-10 py-4 rounded-lg hover:bg-emerald-800 transition-colors font-bold text-lg border-2 border-white/20">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-emerald-500" />
                <span className="text-xl font-bold text-white">RepairGift</span>
              </div>
              <p className="text-sm leading-relaxed">
                Making sustainable living accessible through the gift of repair.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Corporate Gifting</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Redeem Voucher</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Refund Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2025 RepairGift. All rights reserved. Built with 💚 for the planet.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
