import Logo from "@/components/branding/logo";
import { CategoryFilters } from "@/components/ui/filters";
import { Restaurants } from "@/components/ui/restaurants";
import { Sidebar } from "@/components/ui/sidebar";

export default function Page() {
  return (
    <div className='px-8 pt-8 flex flex-col min-h-screen bg-off-white'>
      <header className='flex flex-col items-start justify-center mb-8'>
        <Logo className='' />
        <h1 className='mt-4'>Welcome to Munchies!</h1>
      </header>

      <main className='flex flex-1 overflow-hidden'>
        <Sidebar />
        <div className='flex flex-col flex-1 mx-4'>
          <CategoryFilters />
          <div className='flex-1 overflow-y-auto'>
            <Restaurants />
          </div>
        </div>
      </main>
    </div>
  );
}
