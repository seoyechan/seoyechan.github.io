import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Nowentory - 가구 재고 통합 관리</title>
        <meta name="description" content="가구 재고 통합 관리 플랫폼" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="min-h-screen bg-background text-foreground">
        <div className="container mx-auto py-8">
          <h1 className="text-4xl font-bold text-center mb-8">
            Nowentory
          </h1>
          <p className="text-center text-muted-foreground">
            가구 재고 통합 관리 플랫폼
          </p>
        </div>
      </main>
    </>
  );
}