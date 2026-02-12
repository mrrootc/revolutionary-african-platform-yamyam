"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users,
  Bike,
  Download,
  Calendar,
  ArrowUpRight,
  MapPin,
  Clock,
  Star,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Mock data for charts
const revenueData = [
  { name: "Lun", revenue: 4200000, orders: 42 },
  { name: "Mar", revenue: 5100000, orders: 51 },
  { name: "Mer", revenue: 4800000, orders: 48 },
  { name: "Jeu", revenue: 6200000, orders: 62 },
  { name: "Ven", revenue: 7500000, orders: 75 },
  { name: "Sam", revenue: 8900000, orders: 89 },
  { name: "Dim", revenue: 7200000, orders: 72 },
];

const categoryData = [
  { name: "Africain", value: 45 },
  { name: "Fast Food", value: 25 },
  { name: "Grillades", value: 18 },
  { name: "Cafe", value: 12 },
];

const zoneData = [
  { name: "Kaloum", orders: 156, revenue: 7800000 },
  { name: "Ratoma", orders: 134, revenue: 6700000 },
  { name: "Matam", orders: 98, revenue: 4900000 },
  { name: "Dixinn", orders: 87, revenue: 4350000 },
  { name: "Kipe", orders: 65, revenue: 3250000 },
];

const hourlyData = [
  { hour: "10h", orders: 12 },
  { hour: "11h", orders: 18 },
  { hour: "12h", orders: 45 },
  { hour: "13h", orders: 52 },
  { hour: "14h", orders: 38 },
  { hour: "15h", orders: 22 },
  { hour: "16h", orders: 15 },
  { hour: "17h", orders: 25 },
  { hour: "18h", orders: 48 },
  { hour: "19h", orders: 62 },
  { hour: "20h", orders: 55 },
  { hour: "21h", orders: 35 },
];

const COLORS = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--accent))", "hsl(var(--muted-foreground))"];

const stats = [
  {
    title: "Revenus totaux",
    value: "43.9M GNF",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    description: "vs semaine derniere",
  },
  {
    title: "Commandes",
    value: "439",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingBag,
    description: "cette semaine",
  },
  {
    title: "Nouveaux clients",
    value: "156",
    change: "+23.1%",
    trend: "up",
    icon: Users,
    description: "cette semaine",
  },
  {
    title: "Taux de livraison",
    value: "94.5%",
    change: "-1.2%",
    trend: "down",
    icon: Bike,
    description: "a l'heure",
  },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytiques</h1>
          <p className="text-muted-foreground">Vue d&apos;ensemble des performances de BANTABA</p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="7days">
            <SelectTrigger className="w-40">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Aujourd&apos;hui</SelectItem>
              <SelectItem value="7days">7 derniers jours</SelectItem>
              <SelectItem value="30days">30 derniers jours</SelectItem>
              <SelectItem value="90days">3 derniers mois</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    {stat.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-secondary" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-destructive" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        stat.trend === "up" ? "text-secondary" : "text-destructive"
                      }`}
                    >
                      {stat.change}
                    </span>
                    <span className="text-xs text-muted-foreground">{stat.description}</span>
                  </div>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Revenus & Commandes</CardTitle>
              <Badge variant="secondary" className="text-xs">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                +12.5%
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis yAxisId="left" className="text-xs" tickFormatter={(value) => `${value / 1000000}M`} />
                  <YAxis yAxisId="right" orientation="right" className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number, name: string) => [
                      name === "revenue" ? `${(value / 1000000).toFixed(1)}M GNF` : value,
                      name === "revenue" ? "Revenus" : "Commandes",
                    ]}
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="orders"
                    stroke="hsl(var(--secondary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--secondary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Categories populaires</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [`${value}%`, "Part"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {categoryData.map((category, index) => (
                <div key={category.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-sm text-foreground">{category.name}</span>
                  </div>
                  <span className="text-sm font-medium text-foreground">{category.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Hourly Orders */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="w-5 h-5 text-muted-foreground" />
              Commandes par heure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="hour" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [value, "Commandes"]}
                  />
                  <Bar dataKey="orders" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Zone Performance */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              Performance par zone
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {zoneData.map((zone, index) => (
                <div key={zone.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {index + 1}
                      </div>
                      <span className="font-medium text-foreground">{zone.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{(zone.revenue / 1000000).toFixed(1)}M GNF</p>
                      <p className="text-xs text-muted-foreground">{zone.orders} commandes</p>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(zone.orders / zoneData[0].orders) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Insights */}
      <Card className="bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Star className="w-5 h-5 text-accent" />
            Insights cles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Heure de pointe</p>
              <p className="text-xl font-bold text-foreground">19h - 20h</p>
              <p className="text-xs text-muted-foreground">62 commandes en moyenne</p>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Plat le plus commande</p>
              <p className="text-xl font-bold text-foreground">Riz Sauce Arachide</p>
              <p className="text-xs text-muted-foreground">156 commandes cette semaine</p>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Meilleur restaurant</p>
              <p className="text-xl font-bold text-foreground">Chez Mamadou</p>
              <p className="text-xs text-muted-foreground">Note 4.8/5 - 45 commandes/jour</p>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-1">Panier moyen</p>
              <p className="text-xl font-bold text-foreground">85,000 GNF</p>
              <p className="text-xs text-muted-foreground">+5% vs semaine derniere</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
