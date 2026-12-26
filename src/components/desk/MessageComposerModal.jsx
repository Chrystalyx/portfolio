import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { CheckCircle2, Loader2, Send, X } from 'lucide-react';

const MessageComposerModal = ({ onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '04b60eb5-c45c-4768-a3c4-ea70352fd77d',
          subject: `Portfolio message from ${formData.name}`,
          from_name: formData.name,
          ...formData,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(result.message || 'Could not send message. Try emailing directly.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again or email axelsyahwin@gmail.com.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <Motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Send a message to Axel"
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-md rounded-2xl bg-[#111c22] border border-white/15 shadow-2xl overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl text-[#f4efe8] leading-none">
              Write a Message
            </h2>
            <p className="text-xs font-mono text-[#8fa3aa] mt-1">
              Sends directly to axelsyahwin@gmail.com
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close message composer"
            className="min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center text-[#9fb0b6] hover:text-white hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          {status === 'success' ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 size={38} className="mx-auto text-[#5f9598]" />
              <p className="text-base font-semibold text-[#f4efe8]">Message sent</p>
              <p className="text-sm text-[#b6c5ca]">
                Thanks for reaching out. I will get back to you soon.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 min-h-[42px] px-5 rounded-xl bg-[#f3ece2] text-[#142026] text-sm font-semibold"
              >
                Back to phone
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {status === 'error' && (
                <p className="p-3 rounded-lg bg-red-500/15 border border-red-400/30 text-xs text-red-200">
                  {errorMsg}
                </p>
              )}
              <input
                type="text"
                required
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full min-h-[44px] rounded-xl bg-[#182730] border border-white/15 px-3.5 text-sm text-[#f4efe8] placeholder:text-[#8fa3aa]"
              />
              <input
                type="email"
                required
                placeholder="Your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full min-h-[44px] rounded-xl bg-[#182730] border border-white/15 px-3.5 text-sm text-[#f4efe8] placeholder:text-[#8fa3aa]"
              />
              <textarea
                required
                rows={4}
                placeholder="Write your message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full rounded-xl bg-[#182730] border border-white/15 p-3.5 text-sm text-[#f4efe8] placeholder:text-[#8fa3aa] resize-none"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full min-h-[46px] rounded-xl bg-[#5f9598] text-[#0e1418] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#71a9ac] transition-colors disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </Motion.div>
    </div>
  );
};

export default MessageComposerModal;

