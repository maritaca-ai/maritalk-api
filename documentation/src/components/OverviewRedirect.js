import React, {useEffect} from 'react';
import Head from '@docusaurus/Head';

export default function OverviewRedirect({to, lang}) {
  useEffect(() => { window.location.replace(to); }, [to]);
  return <>
    <Head>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <meta name="robots" content="noindex" />
      <link rel="canonical" href={`https://docs.maritaca.ai${to.split('#')[0]}`} />
    </Head>
    <p><a href={to}>{lang === 'en' ? 'Overview' : 'Visão Geral'}</a></p>
  </>;
}
