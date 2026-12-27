import AdminLayout from "@/components/admin/AdminLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GlobalSEOSettings from "@/components/admin/seo/GlobalSEOSettings";
import RobotsSettings from "@/components/admin/seo/RobotsSettings";
import DefaultSEOSettings from "@/components/admin/seo/DefaultSEOSettings";
import PageSEOTable from "@/components/admin/seo/PageSEOTable";

const AdminSEO = () => {
  return (
    <AdminLayout
      title="SEO Management"
      description="Configure global and page-level SEO settings"
    >
      <Tabs defaultValue="pages" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pages">Page SEO</TabsTrigger>
          <TabsTrigger value="global">Global Settings</TabsTrigger>
          <TabsTrigger value="defaults">Defaults</TabsTrigger>
          <TabsTrigger value="robots">Robots.txt</TabsTrigger>
        </TabsList>

        <TabsContent value="pages" className="space-y-6">
          <PageSEOTable />
        </TabsContent>

        <TabsContent value="global" className="space-y-6">
          <GlobalSEOSettings />
        </TabsContent>

        <TabsContent value="defaults" className="space-y-6">
          <DefaultSEOSettings />
        </TabsContent>

        <TabsContent value="robots" className="space-y-6">
          <RobotsSettings />
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
};

export default AdminSEO;
