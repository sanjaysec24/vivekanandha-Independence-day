import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Camera,
  RefreshCw,
  User,
  Check,
  AlertCircle,
  Sparkles,
  Trash2,
  ChevronDown,
  Ticket,
} from 'lucide-react';
import { StudentData } from '../types';

const VALID_CLASSES = [
  'Pre-KG',
  'LKG',
  'UKG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
];

interface StudentDetailsFormProps {
  initialData?: StudentData | null;
  onSubmit: (data: StudentData) => void;
  isGenerating?: boolean;
}

export const StudentDetailsForm: React.FC<StudentDetailsFormProps> = ({
  initialData,
  onSubmit,
  isGenerating = false,
}) => {
  const [photoUrl, setPhotoUrl] = useState<string>(initialData?.photoUrl || '');
  const [name, setName] = useState<string>(initialData?.name || '');
  const [className, setClassName] = useState<string>(initialData?.className || '');
  const [isProcessingPhoto, setIsProcessingPhoto] = useState<boolean>(false);

  const [errors, setErrors] = useState<{
    photo?: string;
    name?: string;
    className?: string;
  }>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync state when initialData changes (e.g. from parent re-render, edit flow, or reset)
  useEffect(() => {
    if (initialData) {
      setPhotoUrl(initialData.photoUrl || '');
      setName(initialData.name || '');
      setClassName(initialData.className || '');
    } else {
      setPhotoUrl('');
      setName('');
      setClassName('');
      setErrors({});
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }, [initialData]);

  // Optimize & resize photo client-side to prevent memory bloat from 10MB+ phone cameras
  const processAndSetImage = (file: File) => {
    setIsProcessingPhoto(true);

    // Max file size guard: 15MB
    if (file.size > 15 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        photo: 'Photo size is too large. Please choose an image under 15MB.',
      }));
      setIsProcessingPhoto(false);
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        const maxDimension = 900; // Optimal resolution for mobile pass rendering

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const optimizedDataUrl = canvas.toDataURL('image/jpeg', 0.92);
          setPhotoUrl(optimizedDataUrl);
          setErrors((prev) => ({ ...prev, photo: undefined }));
        } else {
          setPhotoUrl(e.target?.result as string);
          setErrors((prev) => ({ ...prev, photo: undefined }));
        }
        setIsProcessingPhoto(false);
      };

      img.onerror = () => {
        setErrors((prev) => ({
          ...prev,
          photo: 'Failed to load this image. Please select another JPG or PNG photo.',
        }));
        setIsProcessingPhoto(false);
      };

      img.src = e.target?.result as string;
    };

    reader.onerror = () => {
      setErrors((prev) => ({
        ...prev,
        photo: 'Could not read the selected image file. Please try again.',
      }));
      setIsProcessingPhoto(false);
    };

    reader.readAsDataURL(file);
  };

  // Handle Photo selection from camera or gallery
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        photo: 'Please choose a valid photo file (JPG, JPEG, PNG, or WEBP).',
      }));
      return;
    }

    processAndSetImage(file);
  };

  const handleRemovePhoto = () => {
    setPhotoUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Capitalize each word nicely
  const formatName = (val: string) => {
    return val
      .trim()
      .split(/\s+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.length <= 50) {
      setName(val);
      if (errors.name) {
        setErrors((prev) => ({ ...prev, name: undefined }));
      }
    }
  };

  const handleClassChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setClassName(e.target.value);
    if (errors.className) {
      setErrors((prev) => ({ ...prev, className: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isGenerating || isProcessingPhoto) return;

    const newErrors: { photo?: string; name?: string; className?: string } = {};

    if (!photoUrl.trim()) {
      newErrors.photo = 'Please upload a photo of your child for the ticket.';
    }

    const trimmedName = name.trim();
    if (!trimmedName) {
      newErrors.name = "Please enter the student's full name.";
    } else if (trimmedName.length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    if (!className.trim() || !VALID_CLASSES.includes(className)) {
      newErrors.className = 'Please select a valid class.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit({
      photoUrl,
      name: formatName(trimmedName),
      className,
    });
  };

  return (
    <section id="student-form-section" className="px-4 py-4 scroll-mt-20">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-4 sm:p-5 shadow-2xl backdrop-blur-md">
        {/* Tricolor Top Bar */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />

        {/* Section Heading */}
        <div className="mb-5 text-left">
          <div className="flex items-center gap-2 mb-1">
            <Ticket className="w-5 h-5 text-amber-400 shrink-0" />
            <h2 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight">
              Create Your Child's Freedom Pass
            </h2>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enter student details to generate the official Independence Day digital pass.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
          {/* Field 1: Student Photo */}
          <div id="photo-upload-group" className="flex flex-col items-center text-center">
            <label className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5 self-start">
              <span>Student Photo</span>
              <span className="text-amber-400 font-black">*</span>
            </label>

            {/* Photo Preview Container */}
            <div className="relative group">
              <div
                className={`w-28 h-28 xs:w-32 xs:h-32 rounded-2xl overflow-hidden border-2 transition-all flex items-center justify-center bg-slate-950 ${
                  errors.photo
                    ? 'border-rose-500/90 shadow-lg shadow-rose-500/20 ring-2 ring-rose-500/30'
                    : photoUrl
                    ? 'border-amber-400 shadow-md shadow-amber-500/20'
                    : 'border-dashed border-slate-700 hover:border-amber-500/60'
                }`}
              >
                {isProcessingPhoto ? (
                  <div className="flex flex-col items-center justify-center p-2 text-amber-400">
                    <RefreshCw className="w-7 h-7 animate-spin mb-1 text-amber-400" />
                    <span className="text-[10px] font-medium text-slate-400">Processing...</span>
                  </div>
                ) : photoUrl ? (
                  <img
                    src={photoUrl}
                    alt="Student Preview"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-2 text-slate-500">
                    <User className="w-10 h-10 mb-1 text-slate-600" />
                    <span className="text-[10px] font-medium text-slate-400">No Photo Selected</span>
                  </div>
                )}
              </div>

              {/* Verified Badge on Upload */}
              {photoUrl && !isProcessingPhoto && (
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-slate-950 p-1 rounded-full border-2 border-slate-900 shadow">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              )}
            </div>

            {/* Hidden Input for Camera / File picker */}
            <input
              ref={fileInputRef}
              id="student-photo-input"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />

            {/* Action Buttons for Photo */}
            <div className="mt-3 flex flex-col items-center gap-1.5 w-full">
              {!photoUrl ? (
                <button
                  type="button"
                  id="upload-photo-btn"
                  disabled={isProcessingPhoto || isGenerating}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full max-w-xs min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700 text-xs font-bold text-amber-300 flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  <Camera className="w-4 h-4 text-amber-400" />
                  <span>Upload Student Photo</span>
                </button>
              ) : (
                <div className="flex items-center justify-center gap-2 w-full max-w-xs">
                  <button
                    type="button"
                    disabled={isProcessingPhoto || isGenerating}
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-sky-400" />
                    <span>Change Photo</span>
                  </button>
                  <button
                    type="button"
                    disabled={isProcessingPhoto || isGenerating}
                    onClick={handleRemovePhoto}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/50 border border-rose-800/60 text-xs font-semibold text-rose-300 flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                    <span>Remove</span>
                  </button>
                </div>
              )}
              <span className="text-[10px] text-slate-500">Supports Camera & Gallery (JPG, PNG, WEBP)</span>
            </div>

            {/* Inline Error for Photo */}
            <AnimatePresence>
              {errors.photo && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="text-xs text-rose-400 font-medium mt-2 flex items-center gap-1"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.photo}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Field 2: Student Name */}
          <div id="student-name-group" className="text-left">
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="student-name-input"
                className="block text-xs font-bold text-slate-300"
              >
                Student Name <span className="text-amber-400 font-black">*</span>
              </label>
              <span className="text-[10px] text-slate-500 font-mono">
                {name.length}/50
              </span>
            </div>
            <div className="relative">
              <input
                id="student-name-input"
                type="text"
                value={name}
                maxLength={50}
                onChange={handleNameChange}
                placeholder="e.g. Jaya Harshini"
                autoCapitalize="words"
                autoComplete="name"
                disabled={isGenerating}
                className={`w-full min-h-[48px] px-3.5 py-3 rounded-xl bg-slate-950/90 text-sm text-slate-100 placeholder-slate-500 border transition-all outline-none focus:ring-2 ${
                  errors.name
                    ? 'border-rose-500/90 focus:ring-rose-500/30'
                    : 'border-slate-700/80 focus:border-amber-500 focus:ring-amber-500/20'
                }`}
              />
            </div>
            <AnimatePresence>
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="text-xs text-rose-400 font-medium mt-1.5 flex items-center gap-1"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.name}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Field 3: Class */}
          <div id="student-class-group" className="text-left">
            <label
              htmlFor="student-class-select"
              className="block text-xs font-bold text-slate-300 mb-1.5"
            >
              Class <span className="text-amber-400 font-black">*</span>
            </label>
            <div className="relative">
              <select
                id="student-class-select"
                value={className}
                onChange={handleClassChange}
                disabled={isGenerating}
                className={`w-full min-h-[48px] px-3.5 py-3 pr-10 rounded-xl bg-slate-950/90 text-sm text-slate-100 border transition-all outline-none appearance-none focus:ring-2 cursor-pointer ${
                  errors.className
                    ? 'border-rose-500/90 focus:ring-rose-500/30'
                    : 'border-slate-700/80 focus:border-amber-500 focus:ring-amber-500/20'
                }`}
              >
                <option value="" disabled className="text-slate-500">
                  Select student's class
                </option>
                {VALID_CLASSES.map((cls) => (
                  <option key={cls} value={cls} className="bg-slate-900 text-slate-100">
                    {cls}
                  </option>
                ))}
              </select>

              {/* Custom Dropdown Arrow */}
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            <AnimatePresence>
              {errors.className && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="text-xs text-rose-400 font-medium mt-1.5 flex items-center gap-1"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.className}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Main Submit Button with Loading Transition */}
          <div className="pt-2">
            <motion.button
              id="generate-freedom-pass-submit-btn"
              type="submit"
              disabled={isGenerating || isProcessingPhoto}
              whileHover={{ scale: isGenerating ? 1 : 1.01 }}
              whileTap={{ scale: isGenerating ? 1 : 0.98 }}
              className="w-full min-h-[52px] py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#FF9933] via-amber-500 to-[#138808] hover:opacity-95 text-slate-950 font-extrabold text-base tracking-wide flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-75"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin text-slate-950" />
                  <span>🇮🇳 Creating Your Freedom Pass...</span>
                </>
              ) : (
                <span>Generate My Freedom Pass 🇮🇳</span>
              )}
            </motion.button>
          </div>
        </form>
      </div>
    </section>
  );
};
