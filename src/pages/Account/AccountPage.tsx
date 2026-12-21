import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  MapPin,
  Package,
  Repeat,
  Heart,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { SeoHead } from '../../components/SeoHead/SeoHead';

type AuthTab = 'login' | 'register' | 'forgot';
type DashboardTab = 'profile' | 'orders' | 'addresses' | 'subscriptions';

export const AccountPage: React.FC = () => {
  const {
    user,
    orders,
    addresses,
    subscriptions,
    wishlist,
    signInUser,
    signOutUser,
    addAddress,
    removeAddress,
    setDefaultAddress,
    updateSubscriptionStatus,
    showToast,
  } = useStore();

  const [authTab, setAuthTab] = useState<AuthTab>('login');
  const [dashTab, setDashTab] = useState<DashboardTab>('orders');

  // Auth form states
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Add address states
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrLine, setAddrLine] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrPin, setAddrPin] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === 'forgot') {
      setResetSent(true);
      showToast('Password reset instructions noted for ' + emailInput);
      return;
    }
    const displayName =
      authTab === 'register'
        ? nameInput.trim() || 'Orchard Member'
        : emailInput.split('@')[0] || 'Orchard Member';
    signInUser(displayName, emailInput.trim(), phoneInput.trim());
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({
      label: addrLabel,
      fullName: user.name || 'Orchard Customer',
      phone: user.phone || '9820000000',
      line1: addrLine,
      city: addrCity,
      state: addrState,
      pincode: addrPin,
      isDefault: false,
    });
    setAddrLine('');
    setAddrCity('');
    setAddrState('');
    setAddrPin('');
    setShowAddressForm(false);
  };

  if (!user.isSignedIn) {
    return (
      <>
        <SeoHead
          title="Customer Account — Sign In or Register | Golden Orchard"
          description="Sign in to view your Golden Orchard orders, saved addresses, and monthly dry fruit subscriptions."
          breadcrumbs={[
            { name: 'Home', url: '/' },
            { name: 'Account', url: '/account' },
          ]}
        />

        <div className="max-w-md mx-auto px-4 py-14 sm:py-20">
          <div className="bg-white border border-sage/40 rounded-md p-6 sm:p-8 space-y-6">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-1">
                Golden Orchard Club
              </p>
              <h1 className="font-serif text-3xl font-bold text-brown">Your Account</h1>
            </div>

            <div className="grid grid-cols-3 border-b border-sage/35 text-xs font-semibold">
              {[
                { id: 'login', label: 'Sign In' },
                { id: 'register', label: 'Register' },
                { id: 'forgot', label: 'Reset' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setAuthTab(t.id as AuthTab);
                    setResetSent(false);
                  }}
                  className={`py-2.5 border-b-2 cursor-pointer transition-colors ${
                    authTab === t.id
                      ? 'border-olive text-olive'
                      : 'border-transparent text-brown/65'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {authTab === 'forgot' && resetSent ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-olive mx-auto" />
                <p className="text-sm text-brown">
                  If an account exists for <strong>{emailInput}</strong>, reset guidance is ready
                  once email delivery is connected.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authTab === 'register' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-brown mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-brown mb-1">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                </div>

                {authTab !== 'forgot' && (
                  <div>
                    <label className="block text-xs font-semibold text-brown mb-1">
                      Password *
                    </label>
                    <input
                      type="password"
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors cursor-pointer"
                >
                  {authTab === 'login' && 'Sign In'}
                  {authTab === 'register' && 'Create Orchard Account'}
                  {authTab === 'forgot' && 'Request Password Reset'}
                </button>
              </form>
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="My Account | Golden Orchard"
        description="Manage your profile, orders, saved addresses, subscriptions, and wishlist."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage/35 pb-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-1">
              Customer Account
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown">
              Welcome, {user.name}
            </h1>
            <p className="text-sm text-brown/75">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={signOutUser}
            className="inline-flex items-center gap-2 px-4 py-2 rounded border border-sage text-sm font-semibold text-brown hover:border-olive cursor-pointer self-start"
          >
            <LogOut className="w-4 h-4 text-olive" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 bg-white border border-sage/40 rounded-md p-3 space-y-1">
            {[
              { id: 'orders', label: 'Order History', icon: Package },
              { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
              { id: 'subscriptions', label: 'Subscribe & Save', icon: Repeat },
              { id: 'profile', label: 'Profile Details', icon: User },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setDashTab(item.id as DashboardTab)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded text-sm font-medium cursor-pointer transition-colors ${
                  dashTab === item.id
                    ? 'bg-cream text-olive font-semibold'
                    : 'text-brown hover:bg-cream/50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}

            <Link
              to="/wishlist"
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded text-sm font-medium text-brown hover:bg-cream/50"
            >
              <span className="inline-flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-olive" />
                <span>Wishlist</span>
              </span>
              <span className="text-xs font-semibold tabular-nums">{wishlist.length}</span>
            </Link>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 bg-white border border-sage/40 rounded-md p-6 sm:p-8">
            {dashTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-bold text-brown">Order History</h2>
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="border border-sage/40 rounded p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-brown">
                        {ord.id} · <span className="text-olive">{ord.status}</span>
                      </p>
                      <p className="text-xs text-brown/70 mt-0.5">
                        {ord.items.map((i) => `${i.name} (${i.weight})`).join(', ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-brown tabular-nums">
                        {formatINR(ord.total)}
                      </span>
                      <Link
                        to={`/track-order?id=${encodeURIComponent(ord.id)}`}
                        className="text-xs font-semibold text-olive underline"
                      >
                        Track
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {dashTab === 'addresses' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-bold text-brown">Saved Addresses</h2>
                  <button
                    type="button"
                    onClick={() => setShowAddressForm((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-olive text-white text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Address</span>
                  </button>
                </div>

                {showAddressForm && (
                  <form
                    onSubmit={handleAddAddress}
                    className="p-4 bg-cream/65 border border-sage/40 rounded space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={addrLabel}
                        onChange={(e) => setAddrLabel(e.target.value)}
                        placeholder="Label (Home / Office)"
                        className="bg-white border border-sage/60 rounded px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={addrPin}
                        onChange={(e) => setAddrPin(e.target.value.replace(/[^\d]/g, ''))}
                        placeholder="6-digit pincode"
                        className="bg-white border border-sage/60 rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      value={addrLine}
                      onChange={(e) => setAddrLine(e.target.value)}
                      placeholder="Street Address"
                      className="w-full bg-white border border-sage/60 rounded px-3 py-2 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={addrCity}
                        onChange={(e) => setAddrCity(e.target.value)}
                        placeholder="City"
                        className="bg-white border border-sage/60 rounded px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        required
                        value={addrState}
                        onChange={(e) => setAddrState(e.target.value)}
                        placeholder="State"
                        className="bg-white border border-sage/60 rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded bg-olive text-white text-xs font-semibold cursor-pointer"
                    >
                      Save Address
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div key={addr.id} className="border border-sage/40 rounded p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase text-olive">
                          {addr.label} {addr.isDefault ? '· Default' : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeAddress(addr.id)}
                          aria-label="Remove address"
                          className="text-brown/50 hover:text-brown cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-brown">{addr.fullName}</p>
                      <p className="text-xs text-brown/80">
                        {addr.line1}, {addr.city}, {addr.state} — {addr.pincode}
                      </p>
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="text-xs font-semibold text-olive underline cursor-pointer"
                        >
                          Set as Default
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {dashTab === 'subscriptions' && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-bold text-brown">
                  Monthly Subscribe &amp; Save
                </h2>
                {subscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="border border-sage/40 rounded p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-brown">
                        {sub.productName} ({sub.weight})
                      </p>
                      <p className="text-xs text-brown/70 mt-0.5 tabular-nums">
                        {formatINR(sub.price)} / {sub.frequency} · Next dispatch:{' '}
                        {sub.nextDispatch} · Status: <strong>{sub.status}</strong>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {sub.status === 'Active' ? (
                        <button
                          type="button"
                          onClick={() => updateSubscriptionStatus(sub.id, 'Paused')}
                          className="px-3 py-1.5 rounded border border-sage text-xs font-semibold cursor-pointer"
                        >
                          Pause
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateSubscriptionStatus(sub.id, 'Active')}
                          className="px-3 py-1.5 rounded bg-olive text-white text-xs font-semibold cursor-pointer"
                        >
                          Resume
                        </button>
                      )}
                      {sub.status !== 'Cancelled' && (
                        <button
                          type="button"
                          onClick={() => updateSubscriptionStatus(sub.id, 'Cancelled')}
                          className="px-3 py-1.5 rounded border border-brown/30 text-xs text-brown/75 cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {dashTab === 'profile' && (
              <div className="space-y-3 text-sm">
                <h2 className="font-serif text-2xl font-bold text-brown mb-2">Profile Details</h2>
                <p>
                  <strong className="text-brown/70">Name:</strong> {user.name}
                </p>
                <p>
                  <strong className="text-brown/70">Email:</strong> {user.email}
                </p>
                <p>
                  <strong className="text-brown/70">Mobile:</strong>{' '}
                  {user.phone || 'Not provided'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
