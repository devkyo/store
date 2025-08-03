"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Product } from "@/types/product";
import { TabsContent } from "@radix-ui/react-tabs";
import { ProductEmpty } from "./empty";
import { ProductItem } from "./item";
import { useProductContext } from "@/context/ProductContext";
import { useEffect, useState } from "react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Loader, Siren, X } from "lucide-react";

type Tab = {
  title: string;
  value: string;
  products: Product[];
};


export const ProductTabs = () => {
  const [loading, setLoading] = useState<Boolean>(true);
  const { products, categories, config } = useProductContext();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [defaultItem, setDefaultItem] = useState<string>('');

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 20;


  const tabs: Tab[] = categories.map(cat => ({
    title: cat.name,
    value: cat.name.toLowerCase(),
    products: products.filter((item) => item.category.toLowerCase() === cat.name.toLowerCase()),
  }));
  const [activeTab, setActiveTab] = useState(tabs.length > 0 ? tabs[0].value : "");

  // const filterProducts = (products: Product[]) => {
  //   return products.filter(product =>
  //     product.name.toLowerCase().includes(searchTerm.toLowerCase())
  //   );
  // };
  // const filtered = products.filter(product =>
  //   product.name.toLowerCase().includes(searchTerm.toLowerCase())
  // );
  const activeTabData = tabs.find((tab) => tab.value === activeTab);
  const filtered = activeTabData
    ? activeTabData.products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.codigo1?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : [];

  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filtered.slice(startIndex, startIndex + productsPerPage);

  useEffect(() => {
    if (!activeTab && categories.length > 0 && products.length > 0) {
      const defaultTab = categories[0].name.toLowerCase();
      setActiveTab(defaultTab);
    }
  }, [activeTab, categories, products]);


  useEffect(() => {
    if (products.length > 0 && categories.length > 0) {
      const firstTab = tabs[0];
      if (firstTab?.value) {
        setDefaultItem(firstTab.value);
      }
      setLoading(false);
    }
  }, [products, categories]);

  return (
    <>


      {loading ? (
        <div className="w-full h-[50vh] flex justify-center items-center">
          <Loader className="w-6 h-6 animate-spin text-gray-500" />
        </div>
      ) :

        <Tabs defaultValue={activeTab} onValueChange={(val) => {
          setActiveTab(val);
          setCurrentPage(1); // reinicia al cambiar de tab
        }}>
          <TabsList className="flex overflow-x-auto w-full scrollbar-hide">
            {tabs.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                className="flex-1"
              >
                {item.title}
              </TabsTrigger>
            ))}
          </TabsList>


          {tabs.map((item) => (
            <TabsContent
              key={item.value}
              value={item.value}
              className="mt-3"
            >
              <div className="flex flex-col md:flex-row gap-2 justify-between mb-3 lg:mb-0">
                {
                  config?.message ? (
                    <Alert className="py-0  flex items-center rounded-sm  lg:h-[30px]" variant="destructive">
                      <div className="text-[14px] mb-0 overflow-hidden whitespace-nowrap">
                        <div className="inline-block animate-marquee">
                          {config?.message}

                        </div>
                      </div>
                    </Alert>) :
                    <div></div>
                }
                <div className="relative w-full mb-3 lg:w-1/3">

                  <input
                    type="text"
                    placeholder="Buscar producto por nombre o codigo de repuesto"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="mb-3 w-full border p-1 rounded text-sm "
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      className="absolute right-2 top-2 text-gray-400 hover:text-red-500"
                      title="Borrar"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>
              {filtered.length > 0 ? (
                <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
                  {currentProducts.map((product, index) => (
                    <ProductItem key={index} item={product} />
                  ))}
                </div>
              ) : (
                <ProductEmpty />
              )}


            </TabsContent>
          ))}

          {filtered.length > productsPerPage && (
            <div className="flex justify-center mt-4 gap-4">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Anterior
              </button>
              <button
                onClick={() =>
                  setCurrentPage((prev) =>
                    prev < Math.ceil(filtered.length / productsPerPage) ? prev + 1 : prev
                  )
                }
                disabled={currentPage >= Math.ceil(filtered.length / productsPerPage)}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Siguiente
              </button>
            </div>
          )}






        </Tabs>

      }
    </>
  );
};
