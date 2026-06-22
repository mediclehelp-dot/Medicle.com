import React from 'react';
import { Check } from 'lucide-react';
import {
  PASSWORD_RULES,
  getPasswordStrength,
} from '../../utils/validators';

const BAR_COLORS = ['#F87171', '#FB923C', '#FBBF24', '#A3E635', '#4ADE80', '#2DD4BF'];

export default function PasswordStrengthMeter({ password }) {
  const { score, total, label } = getPasswordStrength(password);
  const color = BAR_COLORS[score] ?? BAR_COLORS[BAR_COLORS.length - 1];

  if (!password) return null;

  return (
    <div style={{ marginTop: 10, animation: 'authFieldUp 0.3s ease both' }}>
      <div style={{ display: 'flex', gap: 4, marginBottom: 9 }}>
        {PASSWORD_RULES.map((rule, i) => (
          <div
            key={rule.id}
            style={{
              flex: 1,
              height: 3,
              borderRadius: 2,
              background: i < score ? color : 'rgba(255,255,255,0.1)',
              transition: 'background 0.3s ease',
            }}
          />
        ))}
      </div>

      <div style={{ fontSize: 12, fontWeight: 600, color, marginBottom: 10 }}>
        {label} <span style={{ color: 'rgba(255,255,255,0.35)', fontWeight: 400 }}>· {score}/{total} requirements</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 12px' }}>
        {PASSWORD_RULES.map((rule) => {
          const passed = rule.test(password);
          return (
            <div
              key={rule.id}
              className={`auth-hint ${passed ? 'is-success' : 'is-muted'}`}
              style={{ fontSize: 12 }}
            >
              <span
                style={{
                  width: 14, height: 14, borderRadius: '50%',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  background: passed ? 'rgba(74,222,128,0.18)' : 'rgba(255,255,255,0.06)',
                  flexShrink: 0,
                }}
              >
                {passed && <Check size={9} strokeWidth={3} />}
              </span>
              {rule.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
