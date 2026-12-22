'use client';

import { useEffect, useState } from 'react';
import { wsLoad, wsScore } from './wsStore';

// Score saved in this browser for one worksheet.
export default function WsProgress({ who, id, total }) {
  const [txt, setTxt] = useState(null);
  useEffect(() => {
    const st = wsLoad(who, id);
    const { got, done } = wsScore(st.results);
    setTxt(done ? `${got} / ${total}` : null);
  }, [who, id, total]);
  return <span className="ws-score">{txt ?? 'Эхлээгүй'}</span>;
}
