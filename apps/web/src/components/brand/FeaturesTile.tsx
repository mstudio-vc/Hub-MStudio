import type { CSSProperties, ReactNode } from 'react';
import { ICONS } from '@/lib/icons';
import { KUMBH } from '@/lib/logo';
import type { BrandBook } from '@/api/types';
import { Ph, PH } from '@/components/Icon';
import { DishArt } from './DishArt';
import { Tile } from './Tile';

/* Tuile « Fonctionnalités » : quatre maquettes de téléphone légendées. */

const phoneFrame = (height: number): CSSProperties => ({ width: 250, height, borderRadius: 34, background: '#fff', border: '8px solid #101012', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 18px 40px rgba(0,0,0,0.16)' });
const roundIcon = (active: boolean): CSSProperties => ({ width: 34, height: 34, borderRadius: '50%', background: active ? '#0A46B0' : '#EEF3FB', color: active ? '#fff' : '#6B6B68', display: 'flex', alignItems: 'center', justifyContent: 'center' });
const payIcon = (bg: string, fg: string): CSSProperties => ({ aspectRatio: 1, borderRadius: 12, background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center' });

function FeatureCaption({ d, title, text }: { d: string; title: string; text: string }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 6, maxWidth: 250 }}>
      <span style={{ width: 40, height: 40, borderRadius: 12, background: '#0A46B0', color: '#FFC000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Ph d={d} size={22} />
      </span>
      <strong style={{ fontFamily: KUMBH, fontSize: 16, lineHeight: 1.2 }}>{title}</strong>
      <span style={{ fontSize: 13, color: 'rgba(0,0,0,0.65)', lineHeight: 1.4 }}>{text}</span>
    </span>
  );
}

function Feature({ phone, caption }: { phone: ReactNode; caption: ReactNode }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: 16 }}>
      {phone}
      {caption}
    </span>
  );
}

function PhoneDashboard() {
  return (
    <div style={phoneFrame(420)}>
      <div style={{ display: 'flex', gap: 4, padding: '14px 12px 8px', fontSize: 10, fontWeight: 700 }}>
        <span style={{ flex: 1, textAlign: 'center', background: '#fff', borderRadius: 8, padding: 5 }}>Jour</span>
        <span style={{ flex: 1, textAlign: 'center', color: '#8A8A86', padding: 5 }}>Semaine</span>
        <span style={{ flex: 1, textAlign: 'center', color: '#8A8A86', padding: 5 }}>Mois</span>
      </div>
      <div style={{ padding: '0 12px' }}>
        <svg viewBox="0 0 240 90" preserveAspectRatio="none" style={{ width: '100%', height: 90, display: 'block' }} aria-hidden="true">
          <path d="M0 70 L30 60 L60 64 L90 46 L120 52 L150 30 L180 34 L210 14 L240 8 L240 90 L0 90Z" fill="#CFE3FB" />
          <path d="M0 70 L30 60 L60 64 L90 46 L120 52 L150 30 L180 34 L210 14 L240 8" fill="none" stroke="#3F9AF2" strokeWidth={3} />
        </svg>
      </div>
      <div style={{ margin: '10px 12px', borderRadius: 16, background: '#FFC000', padding: 12 }}>
        <span style={{ fontSize: 10 }}>Ventes du jour</span><br />
        <strong style={{ fontFamily: KUMBH, fontSize: 26 }}>1 243 800</strong>
        <span style={{ fontSize: 10 }}> FCFA</span>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <span style={{ flex: 1, background: 'rgba(255,255,255,0.55)', borderRadius: 10, padding: 6, fontSize: 10 }}>Espèces<br /><strong>830 000</strong></span>
          <span style={{ flex: 1, background: 'rgba(255,255,255,0.55)', borderRadius: 10, padding: 6, fontSize: 10 }}>Mobile<br /><strong>413 800</strong></span>
        </div>
      </div>
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-around', padding: '10px 0', borderTop: '1px solid #EEE', color: '#8A8A86' }}>
        <Ph d={PH.grid} size={20} />
        <Ph d={ICONS.receipt} size={20} />
        <Ph d={ICONS.users} size={20} />
      </div>
    </div>
  );
}

type Dishes = NonNullable<BrandBook['editorial']>['menu'];

function PhoneMenu({ menu }: { menu: Dishes }) {
  return (
    <div style={phoneFrame(420)}>
      <div style={{ padding: '14px 12px 6px' }}>
        <div style={{ background: '#EEF3FB', borderRadius: 10, padding: '8px 10px', fontSize: 10, color: '#8A8A86', display: 'flex', gap: 6, alignItems: 'center' }}>
          <Ph d={PH.search} size={12} />Rechercher un plat
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, padding: '6px 12px' }}>
        {[ICONS.forkKnife, ICONS.bowl, ICONS.pot, ICONS.receipt].map((d, i) => (
          <span key={i} style={roundIcon(i === 0)}><Ph d={d} size={16} /></span>
        ))}
      </div>
      <div style={{ padding: '4px 12px', fontSize: 11, fontWeight: 800 }}>Tous les plats</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '6px 12px' }}>
        {menu.map((m) => (
          <div key={m.name} style={{ borderRadius: 14, overflow: 'hidden', background: '#fff', border: '1px solid #EEE' }}>
            <div style={{ height: 62 }}><DishArt dish={m.dish} /></div>
            <div style={{ padding: 6 }}>
              <span style={{ display: 'block', fontSize: 10, fontWeight: 700 }}>{m.name}</span>
              <span style={{ display: 'block', marginTop: 4, borderRadius: 6, background: '#FFC000', textAlign: 'center', fontSize: 9, fontWeight: 700, padding: 3 }}>Ajouter</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhoneOrder({ order }: { order: Dishes }) {
  return (
    <div style={phoneFrame(360)}>
      <div style={{ padding: '14px 14px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong style={{ fontFamily: KUMBH, fontSize: 20 }}>12 380</strong>
        <span style={{ background: '#0A46B0', color: '#fff', borderRadius: 12, padding: '5px 10px', fontSize: 10, fontWeight: 700 }}>Table 4</span>
      </div>
      {order.map((o) => (
        <div key={o.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderTop: '1px solid #F0F0F0' }}>
          <span style={{ width: 34, height: 34, borderRadius: 9, overflow: 'hidden' }}><DishArt dish={o.dish} small /></span>
          <span style={{ flex: 1, fontSize: 11, fontWeight: 700 }}>{o.name}</span>
          <span style={{ fontSize: 11, fontWeight: 700, background: '#EEF3FB', borderRadius: 8, padding: '3px 8px' }}>− 2 +</span>
        </div>
      ))}
    </div>
  );
}

function PhonePayment() {
  return (
    <div style={phoneFrame(360)}>
      <div style={{ padding: 14, fontWeight: 800, fontFamily: KUMBH, fontSize: 16 }}>Paiement</div>
      <div style={{ margin: '0 14px', background: '#EEF3FB', borderRadius: 14, padding: 12, fontSize: 11 }}>
        <strong>Table 4 · 3 plats</strong><br />
        <span className="muted">Total : 12 380 FCFA</span>
      </div>
      <div style={{ padding: 14, fontSize: 11, color: '#6B6B68' }}>Choisissez le mode de paiement</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, padding: '0 14px' }}>
        <span style={payIcon('#FFC000', '#0A46B0')}><Ph d={ICONS.card} size={20} /></span>
        <span style={payIcon('#0F0F0F', '#fff')}><Ph d={ICONS.phone} size={20} /></span>
        <span style={payIcon('#3F9AF2', '#fff')}><Ph d={ICONS.receipt} size={20} /></span>
        <span style={payIcon('#2E7D4F', '#fff')}><Ph d={ICONS.checkSquare} size={20} /></span>
      </div>
    </div>
  );
}

export function FeaturesTile({ menu, order }: { menu: Dishes; order: Dishes }) {
  const storeTag: CSSProperties = { background: '#0F0F0F', color: '#fff', borderColor: '#0F0F0F' };
  return (
    <Tile col={12} row={8} style={{ background: '#FFC000', borderColor: '#FFC000', padding: '28px 32px' }}>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span style={{ fontFamily: KUMBH, fontSize: 30, fontWeight: 800 }}>Fonctionnalités</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="tag" style={storeTag}>App Store</span>
          <span className="tag" style={storeTag}>Google Play</span>
        </span>
      </span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, flex: 1, alignItems: 'end' }}>
        <Feature phone={<PhoneDashboard />} caption={<FeatureCaption d={ICONS.chart} title="Rapports en un clic" text="Des décisions basées sur des données." />} />
        <Feature phone={<PhoneMenu menu={menu} />} caption={<FeatureCaption d={ICONS.bowl} title="Menu clair" text="Tous les plats, un bouton pour ajouter." />} />
        <Feature phone={<PhoneOrder order={order} />} caption={<FeatureCaption d={ICONS.receipt} title="Prise de commande simple" text="Rapide, directement sur le téléphone." />} />
        <Feature phone={<PhonePayment />} caption={<FeatureCaption d={ICONS.card} title="Paiements locaux" text="Adaptés aux réalités africaines." />} />
      </span>
    </Tile>
  );
}
