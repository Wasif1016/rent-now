"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Store,
  User,
  MapPin,
  CheckCircle2,
  CarFront,
  Camera,
  DollarSign,
  Plus,
  ArrowRight,
  Trash2,
  X,
  Loader2,
  Lightbulb,
  Phone,
  Flag,
  Save,
  Check,
  Search,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
} from "@/components/ui/combobox";
import { useTownsLoader } from "@/hooks/use-towns-loader";

// Update Vendor interface to be more flexible if needed, or just keep it and use null for prop
interface Vendor {
  id: string;
  name: string;
  phone: string | null;
  whatsappPhone: string | null;
  email: string | null;
  cityId: string | null;
  townId?: string | null;
  personName?: string | null;
}

interface VehicleBrand {
  id: string;
  name: string;
  slug: string;
}

interface VehicleType {
  id: string;
  name: string;
  slug: string;
}

// Common vehicle features
const AVAILABLE_FEATURES = [
  "Air Conditioning",
  "Bluetooth",
  "GPS Navigation",
  "USB Port",
  "Sunroof",
  "Heated Seats",
  "Backup Camera",
  "Parking Sensors",
  "Cruise Control",
  "Android Auto / Apple CarPlay",
  "Tinted Windows",
  "Leather Seats",
];

interface City {
  id: string;
  name: string;
  slug: string;
}

interface VehicleFormData {
  title: string;
  brand: string;
  brandCustom: string;
  type: string;
  images: string[];
  priceWithinCity: string;
  priceOutOfCity: string;
  features: string[];
}

interface VendorOnboardingFormProps {
  vendor?: Vendor | null;
  brands: VehicleBrand[];
  types: VehicleType[];
  cities: City[];
}

// Available vehicle types with branded icons
const AVAILABLE_VEHICLE_TYPES = [
  { name: "Sedan", icon: "/vehicle-types/sedan.png" },
  { name: "SUV", icon: "/vehicle-types/suv.png" },
  { name: "Hatchback", icon: "/vehicle-types/hatchback.png" },
  { name: "Van", icon: "/vehicle-types/van.png" },
  { name: "Bus", icon: "/vehicle-types/bus.png" },
  { name: "Motorcycle", icon: "/vehicle-types/motorcycle.png" },
];

export function VendorOnboardingForm({
  vendor,
  brands,
  types,
  cities,
}: VendorOnboardingFormProps) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [vendorData, setVendorData] = useState({
    name: vendor?.name || "",
    phone: vendor?.phone || "",
    whatsappPhone: vendor?.whatsappPhone || "",
    email: vendor?.email || "",
    ownerName: vendor?.personName || "",
    cityId: vendor?.cityId || "",
    townId: vendor?.townId || "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};

    if (!vendorData.name.trim()) newErrors.name = "Business Name is required";
    if (!vendorData.ownerName.trim())
      newErrors.ownerName = "Owner Name is required";
    if (!vendorData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vendorData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!vendorData.whatsappPhone.trim())
      newErrors.whatsappPhone = "WhatsApp Number is required";
    if (!vendorData.cityId) newErrors.cityId = "City is required";
    if (towns.length > 0 && !vendorData.townId)
      newErrors.townId = "Town / Area is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setStep(2);
    } else {
      // Scroll to top or first error could be good, but simple validation first
    }
  };

  const { towns } = useTownsLoader({
    cityId: vendorData.cityId,
    enabled: !!vendorData.cityId,
  });

  const [citySearch, setCitySearch] = useState("");
  const [townSearch, setTownSearch] = useState("");

  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(citySearch.toLowerCase())
  );

  const filteredTowns = towns.filter((town) =>
    town.name.toLowerCase().includes(townSearch.toLowerCase())
  );

  const getCityDisplayValue = () => {
    return (
      cities.find((c) => c.id === vendorData.cityId)?.name || "Select City"
    );
  };

  const getTownDisplayValue = () => {
    // If townId is a valid UUID (mock check or just check list), find name.
    // If not in list but has value, assume it's a custom town name.
    const foundTown = towns.find((t) => t.id === vendorData.townId);
    if (foundTown) return foundTown.name;
    if (vendorData.townId && vendorData.townId.length > 0)
      return vendorData.townId; // Custom name
    return "Select Town";
  };

  const [vehicles, setVehicles] = useState<VehicleFormData[]>([]);
  const [currentVehicle, setCurrentVehicle] = useState<VehicleFormData>({
    title: "",
    brand: "",
    brandCustom: "",
    type: "",
    images: [],
    priceWithinCity: "",
    priceOutOfCity: "",
    features: [],
  });

  const [uploadingImage, setUploadingImage] = useState(false);
  const [brandSearch, setBrandSearch] = useState("");
  const [openBrandSelect, setOpenBrandSelect] = useState(false);

  const handleVendorChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setVendorData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSelectVendorCity = (value: string) => {
    setVendorData((prev) => ({ ...prev, cityId: value, townId: "" })); // Reset town when city changes
    if (errors.cityId) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.cityId;
        return newErrors;
      });
    }
  };

  const handleSelectVendorTown = (value: string) => {
    setVendorData((prev) => ({ ...prev, townId: value }));
    if (errors.townId) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.townId;
        return newErrors;
      });
    }
  };

  const handleVehicleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentVehicle((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setCurrentVehicle((prev) => ({ ...prev, [name]: value }));
  };

  const handleTypeSelect = (typeName: string) => {
    const matchedType = types.find(
      (t) => t.name.toLowerCase() === typeName.toLowerCase()
    );
    const value = matchedType ? matchedType.id : typeName.toLowerCase();
    setCurrentVehicle((prev) => ({ ...prev, type: value }));
  };

  const handleFeatureToggle = (feature: string) => {
    setCurrentVehicle((prev) => {
      const exists = prev.features.includes(feature);
      if (exists) {
        return {
          ...prev,
          features: prev.features.filter((f) => f !== feature),
        };
      } else {
        return { ...prev, features: [...prev.features, feature] };
      }
    });
  };

  // Check if type is selected
  const isTypeSelected = (typeName: string) => {
    const currentType = currentVehicle.type;
    if (!currentType) return false;
    const dbType = types.find(
      (t) => t.name.toLowerCase() === typeName.toLowerCase()
    );
    if (dbType && dbType.id === currentType) return true;
    return currentType === typeName.toLowerCase();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setErrorMessage(null);
    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "folder",
      vendor ? `vendor-${vendor.id}` : "public-uploads"
    );

    try {
      const response = await fetch("/api/upload/image", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      setCurrentVehicle((prev) => ({
        ...prev,
        images: [...prev.images, data.url],
      }));
    } catch (error) {
      console.error("Upload error:", error);
      setErrorMessage("Failed to upload image. Please try again.");
    } finally {
      setUploadingImage(false);
    }
  };

  const removeImage = (index: number) => {
    setCurrentVehicle((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const addVehicle = () => {
    setErrorMessage(null);
    setSuccessMessage(null);
    if (
      !currentVehicle.title ||
      !currentVehicle.brand ||
      (currentVehicle.brand === "__custom__" &&
        !currentVehicle.brandCustom.trim()) ||
      !currentVehicle.type ||
      currentVehicle.images.length === 0
    ) {
      setErrorMessage(
        "Please fill in all mandatory fields (Title, Brand (or custom brand), Type, and at least one image)."
      );
      return;
    }

    setVehicles((prev) => [...prev, currentVehicle]);
    setCurrentVehicle({
      title: "",
      brand: "",
      brandCustom: "",
      type: "",
      images: [],
      priceWithinCity: "",
      priceOutOfCity: "",
      features: [],
    });
    setBrandSearch("");
    setSuccessMessage("Vehicle added to list.");
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const removeVehicle = (index: number) => {
    setVehicles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setErrorMessage(null);
    if (vehicles.length === 0) {
      setErrorMessage("Please add at least one vehicle before submitting.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        vendor: vendorData,
        vehicles: vehicles,
      };

      let response;
      if (vendor?.id) {
        response = await fetch(`/api/vendor-onboarding/${vendor.id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        response = await fetch(`/api/public/list-car`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Submission failed");
      }

      setSuccessMessage(
        "Your details and vehicles have been submitted successfully!"
      );
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (error: any) {
      console.error("Submission error:", error);
      setErrorMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Filter brands based on search
  const filteredBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(brandSearch.toLowerCase())
  );

  return (
    <div className="onboarding-page min-h-screen bg-ink text-white font-sans selection:bg-lime/30">
      {/* ── Navbar ────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-ink/80 backdrop-blur-xl border-b border-w06 h-18 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-black text-[20px] tracking-[-0.03em] text-white">
            RentNowPk<span className="text-lime">.</span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-widest bg-w06 px-2 py-1 rounded text-w45 border border-w06 ml-2">Partner Portal</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-w06 border border-w10 flex items-center justify-center font-bold text-lime text-sm">
            {vendorData.name.charAt(0) || "P"}
          </div>
        </div>
      </nav>

      {/* ── Progress Bar ──────────────────────────────────── */}
      <div className="fixed top-18 left-0 right-0 z-40 h-1 bg-ink">
        <div
          className="h-full bg-lime transition-all duration-700 ease-out"
          style={{ width: `${(step / 2) * 100}%`, boxShadow: '0 0 15px var(--color-lime-glow)' }}
        />
      </div>

      <main className={cn(
        "pt-32 pb-24 px-6 md:px-12 mx-auto transition-all duration-500",
        step === 2 ? "max-w-[1400px]" : "max-w-[800px]"
      )}>

        {/* Step 1: Business Details */}
        {step === 1 && (
          <div className="step-1 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center mb-16">
              <p className="eyebrow text-lime text-[11px] font-bold tracking-[0.14em] uppercase mb-3">Onboarding • Stage 01</p>
              <h1 className="text-white text-[clamp(28px,4vw,48px)] font-black tracking-[-0.04em] leading-[1.1] mb-6">
                Let&apos;s grow your <span className="text-lime italic">Agency.</span>
              </h1>
              <p className="text-w45 text-[17px] font-medium max-w-[500px] mx-auto">
                Join Pakistan&apos;s most premium vehicle rental marketplace in minutes.
              </p>
            </div>

            <div className="bg-w03 border border-w06 rounded-[40px] p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                <div className="md:col-span-2 space-y-2">
                  <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Agency Brand Name</Label>
                  <div className="relative">
                    <Store className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-w20" />
                    <Input
                      name="name"
                      value={vendorData.name}
                      onChange={handleVendorChange}
                      className="h-14 bg-ink/50 border-w06 focus:border-w20 focus:bg-w06 rounded-2xl pl-14 text-[15px] font-semibold text-white placeholder:text-w20 transition-all outline-none"
                      placeholder="e.g. Royal Travels PK"
                    />
                  </div>
                  {errors.name && <p className="text-lime text-[11px] font-bold uppercase tracking-wider px-1">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Proprietor Name</Label>
                  <Input
                    name="ownerName"
                    value={vendorData.ownerName}
                    onChange={handleVendorChange}
                    className="h-14 bg-ink/50 border-w06 focus:border-w20 focus:bg-w06 rounded-2xl px-6 text-[15px] font-semibold text-white placeholder:text-w20"
                    placeholder="Full legal name"
                  />
                  {errors.ownerName && <p className="text-lime text-[11px] font-bold uppercase tracking-wider px-1">{errors.ownerName}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">WhatsApp for Booking</Label>
                  <div className="relative">
                    <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-w20" />
                    <Input
                      name="whatsappPhone"
                      value={vendorData.whatsappPhone}
                      onChange={handleVendorChange}
                      className="h-14 bg-ink/50 border-w06 focus:border-w20 focus:bg-w06 rounded-2xl pl-14 text-[15px] font-semibold text-white placeholder:text-w20"
                      placeholder="923001234567"
                    />
                  </div>
                  {errors.whatsappPhone && <p className="text-lime text-[11px] font-bold uppercase tracking-wider px-1">{errors.whatsappPhone}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Operational City</Label>
                  <Combobox value={vendorData.cityId} onValueChange={(v) => handleSelectVendorCity(v as string)}>
                    <ComboboxInput
                      placeholder={getCityDisplayValue()}
                      className="h-14 bg-ink/50 border-w06 focus:border-w20 focus:bg-w06 rounded-2xl px-6 text-[15px] font-semibold text-white placeholder:text-w20"
                    />
                    <ComboboxContent className="bg-ink border-w10 text-white rounded-2xl p-2 shadow-2xl">
                      <ComboboxList>
                        {cities.map(c => <ComboboxItem key={c.id} value={c.id} className="rounded-xl hover:bg-w06">{c.name}</ComboboxItem>)}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </div>

                <div className="space-y-2">
                  <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Operational Area</Label>
                  <Combobox value={vendorData.townId} onValueChange={(v) => handleSelectVendorTown(v as string)} disabled={!vendorData.cityId}>
                    <ComboboxInput
                      placeholder={getTownDisplayValue()}
                      className="h-14 bg-ink/50 border-w06 focus:border-w20 focus:bg-w06 rounded-2xl px-6 text-[15px] font-semibold text-white placeholder:text-w20"
                    />
                    <ComboboxContent className="bg-ink border-w10 text-white rounded-2xl p-2 shadow-2xl">
                      <ComboboxList>
                        {towns.map(t => <ComboboxItem key={t.id} value={t.id} className="rounded-xl hover:bg-w06">{t.name}</ComboboxItem>)}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </div>
              </div>

              <div className="mt-12 flex items-center justify-between pt-12 border-t border-w06">
                <div className="text-w45 text-[13px] font-medium hidden sm:block">
                  <span className="text-lime mr-2">✓</span> Instant Verification Available
                </div>
                <button
                  onClick={handleNextStep}
                  className="group h-[58px] px-10 bg-lime text-ink rounded-full text-[15px] font-black hover:bg-[#d4ff1a] hover:shadow-[0_10px_30px_var(--color-lime-glow)] transition-all flex items-center gap-3"
                >
                  Continue to Fleet
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Add Vehicles */}
        {step === 2 && (
          <div className="step-2 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="flex flex-col lg:flex-row gap-12">

              {/* Form Entry */}
              <div className="lg:w-2/3 space-y-12">
                <div>
                  <p className="eyebrow text-lime text-[11px] font-bold tracking-[0.14em] uppercase mb-3">Onboarding • Stage 02</p>
                  <h1 className="text-white text-[clamp(28px,3vw,42px)] font-black tracking-[-0.04em] leading-[1.1]">
                    Add your <span className="text-lime">Vehicles.</span>
                  </h1>
                </div>

                <div className="bg-w03 border border-w06 rounded-[40px] p-8 md:p-10 space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Brand</Label>
                      <Select value={currentVehicle.brand} onValueChange={(v) => handleSelectChange('brand', v)}>
                        <SelectTrigger className="h-14 bg-ink/50 border-w06 rounded-2xl px-6 text-[15px] font-semibold">
                          <SelectValue placeholder="Select Brand" />
                        </SelectTrigger>
                        <SelectContent className="bg-ink border-w10 text-white rounded-2xl p-2 shadow-2xl">
                          {brands.map(b => (
                            <SelectItem key={b.id} value={b.id} className="rounded-xl hover:bg-w06">{b.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Model Name</Label>
                      <Input
                        name="title"
                        value={currentVehicle.title}
                        onChange={(e) => handleVehicleChange(e as any)}
                        className="h-14 bg-ink/50 border-w06 focus:border-w20 focus:bg-w06 rounded-2xl px-6 text-[15px] font-semibold text-white placeholder:text-w20"
                        placeholder="e.g. Corolla Grandi"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Vehicle Type</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                      {AVAILABLE_VEHICLE_TYPES.map(type => (
                        <button
                          key={type.name}
                          onClick={() => handleTypeSelect(type.name)}
                          className={cn(
                            "group py-6 rounded-3xl border transition-all duration-300 flex flex-col items-center gap-3",
                            isTypeSelected(type.name)
                              ? "bg-lime text-ink border-lime shadow-[0_0_20px_rgba(200,255,0,0.2)]"
                              : "bg-ink/50 border-w06 text-w45 hover:border-w10 hover:bg-w06"
                          )}
                        >
                          {/* Replacement for image path if not exists, using icon fallback could be better but sticking to data */}
                          <CarFront className={cn("w-6 h-6", isTypeSelected(type.name) ? "text-ink" : "text-w20")} />
                          <span className="text-[11px] font-black uppercase tracking-wider">{type.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Upload Shots</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {currentVehicle.images.map((img, i) => (
                        <div key={i} className="aspect-[4/3] relative rounded-2xl overflow-hidden border border-w06 group">
                          <Image src={img} alt="Vehicle preview" fill className="object-cover" />
                          <button onClick={() => removeImage(i)} className="absolute top-2 right-2 w-8 h-8 rounded-full bg-ink/60 backdrop-blur-md flex items-center justify-center text-white hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <label className="aspect-[4/3] rounded-2xl border-2 border-dashed border-w10 bg-ink/30 hover:bg-w03 hover:border-w45 cursor-pointer transition-all flex flex-col items-center justify-center gap-2 group">
                        <Input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={uploadingImage} />
                        {uploadingImage ? <Loader2 className="w-6 h-6 animate-spin text-lime" /> : <Plus className="w-8 h-8 text-w20 group-hover:text-lime transition-colors" />}
                        <span className="text-[10px] font-black uppercase tracking-widest text-w20 group-hover:text-white">Add Photo</span>
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-w06">
                    <div className="space-y-2">
                      <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Daily Price (Within City)</Label>
                      <div className="relative">
                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-w20 font-black text-[15px]">Rs.</span>
                        <Input
                          name="priceWithinCity"
                          type="number"
                          value={currentVehicle.priceWithinCity}
                          onChange={(e) => handleVehicleChange(e as any)}
                          className="h-14 bg-ink/50 border-w06 focus:border-w20 focus:bg-w06 rounded-2xl pl-16 text-[18px] font-black text-white placeholder:text-w20"
                          placeholder="5,000"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase px-1">Daily Price (Self Drive)</Label>
                      <div className="relative">
                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-w20 font-black text-[15px]">Rs.</span>
                        <Input
                          name="priceOutOfCity" // Mapping to a price field for UI demo
                          type="number"
                          value={currentVehicle.priceOutOfCity}
                          onChange={(e) => handleVehicleChange(e as any)}
                          className="h-14 bg-ink/50 border-w06 focus:border-w20 focus:bg-w06 rounded-2xl pl-16 text-[18px] font-black text-white placeholder:text-w20"
                          placeholder="10,000"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 flex justify-end">
                    <button
                      onClick={addVehicle}
                      className="h-[54px] px-8 bg-w06 border border-w10 text-white rounded-full text-[14px] font-black hover:bg-w10 transition-all flex items-center gap-3"
                    >
                      <Plus className="w-5 h-5" />
                      Add to Fleet
                    </button>
                  </div>
                </div>
              </div>

              {/* Fleet Summary Sidebar */}
              <div className="lg:w-1/3">
                <div className="sticky top-32 bg-w03 border border-w06 rounded-[32px] p-8 space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white text-[18px] font-black tracking-[-0.03em]">Your Fleet</h3>
                    <span className="w-8 h-8 rounded-full bg-lime text-ink flex items-center justify-center text-[13px] font-black shadow-lg shadow-lime/20">{vehicles.length}</span>
                  </div>

                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {vehicles.length === 0 ? (
                      <div className="py-12 text-center text-w20 border-2 border-dashed border-w06 rounded-[24px]">
                        <CarFront className="w-10 h-10 mx-auto mb-3 opacity-20" />
                        <p className="text-[13px] font-bold">No vehicles added</p>
                      </div>
                    ) : (
                      vehicles.map((v, i) => (
                        <div key={i} className="group relative bg-ink/40 border border-w06 rounded-2xl p-3 flex items-center gap-4 hover:border-w10 transition-all">
                          <div className="w-16 h-12 relative rounded-lg overflow-hidden shrink-0">
                            <Image src={v.images[0]} alt="" fill className="object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-white text-[13px] font-extrabold truncate">{v.title}</h4>
                            <p className="text-lime text-[11px] font-black uppercase mt-0.5">Rs. {v.priceWithinCity}/day</p>
                          </div>
                          <button onClick={() => removeVehicle(i)} className="text-w20 hover:text-white transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="pt-8 border-t border-w06 space-y-4">
                    <div className="bg-ink/50 p-4 rounded-2xl border border-w06">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-lime mt-0.5 shrink-0" />
                        <p className="text-w45 text-[12px] font-medium leading-relaxed">
                          By publishing, you agree to our <span className="text-white underline font-bold">Vendor Terms</span> and verification process.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={loading || vehicles.length === 0}
                      className="w-full h-[60px] bg-lime text-ink rounded-full text-[16px] font-black hover:bg-[#d4ff1a] hover:shadow-[0_12px_40px_var(--color-lime-glow)] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale"
                    >
                      {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Publish Fleet <ArrowRight className="w-5 h-5" /></>}
                    </button>
                    <button onClick={() => setStep(1)} className="w-full text-w45 text-[13px] font-bold hover:text-white transition-colors">Back to Details</button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* Global Toast / Messages could be added here */}
      {errorMessage && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-red-500 text-white px-8 py-4 rounded-2xl shadow-2xl font-black text-[14px] flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5">
          <X className="w-5 h-5" />
          {errorMessage}
        </div>
      )}
      {successMessage && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-lime text-ink px-8 py-4 rounded-2xl shadow-2xl font-black text-[14px] flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5">
          <Check className="w-5 h-5" />
          {successMessage}
        </div>
      )}

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(200, 255, 0, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(200, 255, 0, 0.2);
        }
      `}</style>
    </div>
  );
}
