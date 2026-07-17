import { Session } from '@auth0/nextjs-auth0';
import App, { AppContext, AppProps } from 'next/app'
import { auth0 } from '../lib/auth0';

export default function MyApp({ Component, pageProps }: AppProps) {

    console.log("pageProps: ");
    console.log(pageProps);
    return (
        <Component {...pageProps}/>
    )
}

MyApp.getInitialProps = async (appContext: AppContext) => {
  const appProps = App.getInitialProps(appContext)

  const session = await auth0.getSession(appContext.ctx.req, appContext.ctx.res) 

  // ruleid: nextjs-props
  return { ...appProps, session }
}

swapped.getInitialProps = async (appContext: AppContext) => {
  const appProps = App.getInitialProps(appContext)

  const session =
    appContext.ctx.req && appContext.ctx.res ?
      await auth0.getAccessToken(appContext.ctx.req, appContext.ctx.res)
    : undefined

  // ruleid: nextjs-props
  return {session, ...appProps}
}

sandwich.getServerSideProps = async (appContext: AppContext) => {
  const appProps = App.getInitialProps(appContext)
  const foobar = ""

  const session = await auth0.getSession(appContext.ctx.req, appContext.ctx.res) 

  // ruleid: nextjs-props
  return { ...appProps, session, foobar}
}

onlysession.getStaticProps = async (appContext: AppContext) => {
  const appProps = App.getInitialProps(appContext)

  const session = await auth0.getSession(appContext.ctx.req, appContext.ctx.res) 

  // ruleid: nextjs-props
  return { session }
}

fixed.getInitialProps = async (appContext: AppContext) => {
  const appProps = App.getInitialProps(appContext)

  const session =
    appContext.ctx.req && appContext.ctx.res ?
      await auth0.getSession(appContext.ctx.req, appContext.ctx.res)
    : undefined

  // ok: nextjs-props
  return {...appProps}
}

sanitised.getInitialProps = async (appContext: AppContext) => {
  const appProps = App.getInitialProps(appContext)

  const session =
    appContext.ctx.req && appContext.ctx.res ?
      await auth0.getAccessToken(appContext.ctx.req, appContext.ctx.res)
    : undefined

  // ok: nextjs-props
  return {...appProps, user: session.user}
}
