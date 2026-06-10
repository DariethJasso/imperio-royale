"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ImageUpload from "@/components/ImageUpload";
import { useAuth } from "@/contexts/AuthContext";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

interface NewsItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  content: string;
  date: string;
  duration: string;
}

interface GuideItem {
  id: string;
  title: string;
  description: string;
  image: string;
  difficulty: string;
  duration: string;
  stepsCount: number;
  keyPoints: string[];
  tips: string[];
}

interface RewardItem {
  id: string;
  name: string;
  type: string;
  image: string;
  qrImage?: string;
  manualCode?: string;
  link?: string;
  expirationDate: string;
  isActive: boolean;
}

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"news" | "guides" | "rewards">("news");
  const [showEditor, setShowEditor] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsItem | GuideItem | RewardItem | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  
  // Estados para inputs dinámicos de guías
  const [keyPoints, setKeyPoints] = useState<string[]>(['']);
  const [tips, setTips] = useState<string[]>(['']);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
    difficulty: "Intermedio",
    content: "",
    duration: "5 min",
    steps: 5,
    featured: false,
    // Reward fields
    name: "",
    type: "",
    qrImage: "",
    manualCode: "",
    link: "",
    expirationDate: "",
    isActive: true,
  });

  const [news, setNews] = useState<NewsItem[]>([]);
  const [guides, setGuides] = useState<GuideItem[]>([]);
  const [rewards, setRewards] = useState<RewardItem[]>([]);

  useEffect(() => {
    if (!user || !user.isAdmin) {
      router.push("/");
      return;
    }

    // Fetch news, guides, and rewards from API
    async function fetchData() {
      try {
        // Fetch news
        const newsResponse = await fetch('/api/news');
        if (newsResponse.ok) {
          const newsData = await newsResponse.json();
          setNews(newsData);
        }

        // Fetch guides
        const guidesResponse = await fetch('/api/guides');
        if (guidesResponse.ok) {
          const guidesData = await guidesResponse.json();
          // Parse JSON strings to arrays
          const parsedGuides = guidesData.map((guide: any) => ({
            ...guide,
            keyPoints: JSON.parse(guide.keyPoints),
            tips: JSON.parse(guide.tips),
          }));
          setGuides(parsedGuides);
        }

        // Fetch rewards
        const rewardsResponse = await fetch('/api/rewards');
        if (rewardsResponse.ok) {
          const rewardsData = await rewardsResponse.json();
          setRewards(rewardsData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }

    fetchData();
  }, [user, router]);

  const handleSave = async () => {
    try {
      if (activeTab === "news") {
        const method = editingItem ? 'PUT' : 'POST';
        const body = editingItem 
          ? { id: editingItem.id, ...formData }
          : formData;

        const response = await fetch('/api/news', {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });

        if (response.ok) {
          const savedNews = await response.json();
          if (editingItem) {
            setNews(news.map((n) => (n.id === editingItem.id ? savedNews : n)));
          } else {
            setNews([...news, savedNews]);
          }
        }
      } else if (activeTab === "guides") {
        const method = editingItem ? 'PUT' : 'POST';
        const body = editingItem 
          ? { 
              id: editingItem.id,
              title: formData.title,
              description: formData.description,
              image: formData.image,
              difficulty: formData.difficulty,
              keyPoints: keyPoints.filter(kp => kp.trim() !== ''),
              tips: tips.filter(t => t.trim() !== ''),
              duration: formData.duration,
              stepsCount: keyPoints.filter(kp => kp.trim() !== '').length,
            }
          : {
              title: formData.title,
              description: formData.description,
              image: formData.image,
              difficulty: formData.difficulty,
              keyPoints: keyPoints.filter(kp => kp.trim() !== ''),
              tips: tips.filter(t => t.trim() !== ''),
              duration: formData.duration,
              stepsCount: keyPoints.filter(kp => kp.trim() !== '').length,
            };

        const response = await fetch('/api/guides', {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });

        if (response.ok) {
          const savedGuide = await response.json();
          // Parse JSON strings back to arrays for display
          const guideWithParsedArrays = {
            ...savedGuide,
            keyPoints: JSON.parse(savedGuide.keyPoints),
            tips: JSON.parse(savedGuide.tips),
          };
          if (editingItem) {
            setGuides(guides.map((g) => (g.id === editingItem.id ? guideWithParsedArrays : g)));
          } else {
            setGuides([...guides, guideWithParsedArrays]);
          }
        }
      } else if (activeTab === "rewards") {
        const method = editingItem ? 'PUT' : 'POST';
        const body = editingItem 
          ? { id: editingItem.id, ...formData }
          : {
              name: formData.name,
              type: formData.type,
              image: formData.image,
              qrImage: formData.qrImage || null,
              manualCode: formData.manualCode || null,
              link: formData.link || null,
              expirationDate: formData.expirationDate,
              isActive: formData.isActive,
            };

        const response = await fetch('/api/rewards', {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });

        if (response.ok) {
          const savedReward = await response.json();
          if (editingItem) {
            setRewards(rewards.map((r) => (r.id === editingItem.id ? savedReward : r)));
          } else {
            setRewards([...rewards, savedReward]);
          }
        }
      }

      setShowEditor(false);
      setEditingItem(null);
      resetForm();
    } catch (error) {
      console.error('Error saving:', error);
      alert('Error al guardar. Por favor intenta de nuevo.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar este elemento?')) {
      return;
    }

    try {
      if (activeTab === "news") {
        const response = await fetch(`/api/news?id=${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          setNews(news.filter((n) => n.id !== id));
        }
      } else if (activeTab === "guides") {
        const response = await fetch(`/api/guides?id=${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          setGuides(guides.filter((g) => g.id !== id));
        }
      } else if (activeTab === "rewards") {
        const response = await fetch(`/api/rewards?id=${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          setRewards(rewards.filter((r) => r.id !== id));
        }
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Error al eliminar. Por favor intenta de nuevo.');
    }
  };

  const handleEdit = (item: NewsItem | GuideItem | RewardItem) => {
    setEditingItem(item);
    if ("name" in item) {
      // Reward item
      setFormData({
        ...formData,
        name: item.name,
        type: item.type,
        image: item.image,
        qrImage: item.qrImage || "",
        manualCode: item.manualCode || "",
        link: item.link || "",
        expirationDate: new Date(item.expirationDate).toISOString().slice(0, 16),
        isActive: item.isActive,
      });
    } else if ("keyPoints" in item) {
      // Guide item
      setFormData({
        ...formData,
        title: item.title,
        description: item.description,
        image: item.image,
        difficulty: item.difficulty,
        duration: item.duration,
      });
      setKeyPoints(item.keyPoints);
      setTips(item.tips);
    } else {
      // News item
      setFormData({
        ...formData,
        title: item.title,
        description: item.description,
        image: item.image,
        category: "category" in item ? (item.category as string) : "",
        difficulty: "difficulty" in item ? (item.difficulty as string) : "Intermedio",
        content: item.content,
        duration: item.duration,
        steps: "steps" in item ? (item.steps as number) : 5,
        featured: false,
      });
    }
    setShowEditor(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      image: "",
      category: "",
      difficulty: "Intermedio",
      content: "",
      duration: "5 min",
      steps: 5,
      featured: false,
      // Reward fields
      name: "",
      type: "",
      qrImage: "",
      manualCode: "",
      link: "",
      expirationDate: "",
      isActive: true,
    });
    // Reset guide arrays
    setKeyPoints(['']);
    setTips(['']);
  };

  const handleContentChange = useCallback((value: string) => {
    setFormData(prev => ({ ...prev, content: value }));
  }, []);

  const quillModules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'align': [] }],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['blockquote', 'code-block'],
      ['link', 'image', 'video'],
      ['clean']
    ],
  }), []);

  const quillFormats = [
    'header',
    'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'align',
    'list', 'bullet',
    'blockquote', 'code-block',
    'link', 'image', 'video'
  ];

  if (!user || !user.isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <Navbar />

      <div className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="mb-8">
          <h1 className="text-4xl font-black text-white mb-2">Panel de Administración</h1>
          <p className="text-gray-400 font-semibold">
            Gestiona noticias y guías con soporte de Markdown
          </p>
        </div>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("news")}
            className={`px-6 py-3 rounded-lg font-bold transition-all ${
              activeTab === "news"
                ? "bg-blue-600 text-white"
                : "bg-blue-950/30 text-gray-400 hover:bg-blue-950/50 border border-blue-900"
            }`}
          >
            Noticias ({news.length})
          </button>
          <button
            onClick={() => setActiveTab("guides")}
            className={`px-6 py-3 rounded-lg font-bold transition-all ${
              activeTab === "guides"
                ? "bg-blue-600 text-white"
                : "bg-blue-950/30 text-gray-400 hover:bg-blue-950/50 border border-blue-900"
            }`}
          >
            Guías ({guides.length})
          </button>
          <button
            onClick={() => setActiveTab("rewards")}
            className={`px-6 py-3 rounded-lg font-bold transition-all ${
              activeTab === "rewards"
                ? "bg-blue-600 text-white"
                : "bg-blue-950/30 text-gray-400 hover:bg-blue-950/50 border border-blue-900"
            }`}
          >
            Recompensas ({rewards.length})
          </button>
          <button
            onClick={() => {
              setShowEditor(true);
              setEditingItem(null);
              resetForm();
            }}
            className="ml-auto bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Crear {activeTab === "news" ? "Noticia" : activeTab === "guides" ? "Guía" : "Recompensa"}
          </button>
        </div>

        {!showEditor ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTab === "rewards" ? (
              rewards.map((reward) => (
                <div
                  key={reward.id}
                  className="bg-blue-950/20 border border-blue-900 rounded-lg p-6"
                >
                  <img
                    src={reward.image}
                    alt={reward.name}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-bold text-lg">{reward.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      reward.isActive ? 'bg-green-600 text-white' : 'bg-gray-600 text-gray-300'
                    }`}>
                      {reward.isActive ? 'Activa' : 'Inactiva'}
                    </span>
                  </div>
                  <p className="text-blue-400 text-sm mb-2">{reward.type}</p>
                  <p className="text-gray-400 text-xs mb-2">
                    Expira: {new Date(reward.expirationDate).toLocaleDateString('es-ES')}
                  </p>
                  {reward.manualCode && (
                    <p className="text-yellow-400 text-sm font-mono mb-4 bg-gray-900/50 px-2 py-1 rounded">
                      {reward.manualCode}
                    </p>
                  )}
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => handleEdit(reward)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded transition-all flex items-center justify-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(reward.id)}
                      className="px-4 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              (activeTab === "news" ? news : guides).map((item) => (
                <div
                  key={item.id}
                  className="bg-blue-950/20 border border-blue-900 rounded-lg p-6"
                >
                  <div className="flex gap-4 mb-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-32 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                      <p className="text-gray-400 text-sm line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded transition-all flex items-center justify-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded transition-all flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Eliminar
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="bg-blue-950/20 border border-blue-900 rounded-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-white">
                {editingItem ? "Editar" : "Crear"} {activeTab === "news" ? "Noticia" : activeTab === "guides" ? "Guía" : "Recompensa"}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPreview(!showPreview)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded transition-all flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  {showPreview ? "Editor" : "Vista Previa"}
                </button>
                <button
                  onClick={() => {
                    setShowEditor(false);
                    setEditingItem(null);
                    resetForm();
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white font-bold px-4 py-2 rounded transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded transition-all"
                >
                  Guardar
                </button>
              </div>
            </div>

            {!showPreview ? (
              <div className="space-y-2">
                {activeTab === "rewards" ? (
                  <>
                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Nombre de la Recompensa *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                        placeholder="Ej: Cofre Legendario Gratis"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Tipo *</label>
                      <input
                        type="text"
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                        placeholder="Ej: Cofre, Gemas, Oro, Pase Royale"
                        required
                      />
                    </div>

                    <ImageUpload
                      currentImage={formData.image}
                      onImageChange={(url) => setFormData({ ...formData, image: url })}
                      label="Imagen Principal *"
                      bucket="rewards"
                    />

                    <ImageUpload
                      currentImage={formData.qrImage}
                      onImageChange={(url) => setFormData({ ...formData, qrImage: url })}
                      label="Imagen QR (Opcional)"
                      bucket="rewards"
                    />

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Código Manual (Opcional)</label>
                      <input
                        type="text"
                        value={formData.manualCode}
                        onChange={(e) => setFormData({ ...formData, manualCode: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm font-mono"
                        placeholder="CODIGO123"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Link de Redención (Opcional)</label>
                      <input
                        type="url"
                        value={formData.link}
                        onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                        placeholder="https://link.clashroyale.com/..."
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Fecha de Expiración *</label>
                      <input
                        type="datetime-local"
                        value={formData.expirationDate}
                        onChange={(e) => setFormData({ ...formData, expirationDate: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                        required
                      />
                    </div>

                    <div className="flex items-center gap-2 bg-blue-950/20 border border-blue-800 rounded px-2 py-1.5">
                      <input
                        type="checkbox"
                        id="isActive"
                        checked={formData.isActive}
                        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                        className="w-3.5 h-3.5 bg-blue-950/40 border-blue-600 rounded"
                      />
                      <label htmlFor="isActive" className="text-white font-semibold text-xs cursor-pointer">
                        Recompensa Activa
                      </label>
                    </div>
                  </>
                ) : activeTab === "guides" ? (
                  <>
                    {/* Formulario de Guías */}
                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Título *</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Descripción *</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm h-16 resize-none"
                        required
                      />
                    </div>

                    <ImageUpload
                      currentImage={formData.image}
                      onImageChange={(url) => setFormData({ ...formData, image: url })}
                      label="Imagen de la Guía *"
                      bucket="guides"
                    />

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Duración</label>
                      <input
                        type="text"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                        placeholder="8 min"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Dificultad</label>
                      <select
                        value={formData.difficulty}
                        onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                      >
                        <option>Principiante</option>
                        <option>Intermedio</option>
                        <option>Avanzado</option>
                      </select>
                    </div>

                    {/* Conceptos Clave (Pasos) */}
                    <div className="border border-blue-800 rounded-lg p-4 bg-blue-950/20">
                      <div className="flex items-center justify-between mb-3">
                        <label className="text-blue-400 font-bold text-sm uppercase">Conceptos Clave (Pasos)</label>
                        <button
                          type="button"
                          onClick={() => setKeyPoints([...keyPoints, ''])}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1 rounded transition-all"
                        >
                          + Agregar Paso
                        </button>
                      </div>
                      <div className="space-y-2">
                        {keyPoints.map((kp, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span className="text-blue-400 font-bold text-sm mt-2">{idx + 1}.</span>
                            <input
                              type="text"
                              value={kp}
                              onChange={(e) => {
                                const newKP = [...keyPoints];
                                newKP[idx] = e.target.value;
                                setKeyPoints(newKP);
                              }}
                              className="flex-1 bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                              placeholder="Ej: No tomes decisiones sin conocer las cartas del oponente"
                            />
                            {keyPoints.length > 1 && (
                              <button
                                type="button"
                                onClick={() => setKeyPoints(keyPoints.filter((_, i) => i !== idx))}
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-bold transition-all"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Consejos */}
                    <div className="border border-yellow-800 rounded-lg p-4 bg-yellow-950/20">
                      <div className="flex items-center justify-between mb-3">
                        <label className="text-yellow-400 font-bold text-sm uppercase">Consejos que Puedes Tomar</label>
                        <button
                          type="button"
                          onClick={() => setTips([...tips, ''])}
                          className="bg-yellow-600 hover:bg-yellow-700 text-white text-xs font-bold px-3 py-1 rounded transition-all"
                        >
                          + Agregar Consejo
                        </button>
                      </div>
                      <div className="space-y-2">
                        {tips.map((tip, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span className="text-yellow-400 font-bold text-sm mt-2">💡</span>
                            <input
                              type="text"
                              value={tip}
                              onChange={(e) => {
                                const newTips = [...tips];
                                newTips[idx] = e.target.value;
                                setTips(newTips);
                              }}
                              className="flex-1 bg-yellow-950/40 border border-yellow-800 rounded px-2 py-1.5 text-white text-sm"
                              placeholder="Ej: Practica el kiting para atraer tropas enemigas"
                            />
                            {tips.length > 1 && (
                              <button
                                type="button"
                                onClick={() => setTips(tips.filter((_, i) => i !== idx))}
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-bold transition-all"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Formulario de Noticias */}
                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Título</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Descripción</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm h-16 resize-none"
                      />
                    </div>

                    <ImageUpload
                      currentImage={formData.image}
                      onImageChange={(url) => setFormData({ ...formData, image: url })}
                      label="Imagen de la Noticia"
                      bucket="news"
                    />

                    <div className="flex items-center gap-2 bg-blue-950/20 border border-blue-800 rounded px-2 py-1.5">
                      <input
                        type="checkbox"
                        id="featured"
                        checked={formData.featured}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                      className="w-3.5 h-3.5 bg-blue-950/40 border-blue-600 rounded"
                    />
                      <label htmlFor="featured" className="text-white font-semibold text-xs cursor-pointer">
                      Destacada (página principal)
                    </label>
                  </div>

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Categoría</label>
                      <input
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        placeholder="IMPORTANTE, etc."
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm placeholder-gray-500"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">Duración</label>
                      <input
                        type="text"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full bg-blue-950/40 border border-blue-800 rounded px-2 py-1.5 text-white text-sm"
                        placeholder="5 min"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold text-xs mb-0.5">
                        Contenido
                      </label>
                      <ReactQuill
                        theme="snow"
                        value={formData.content}
                        onChange={handleContentChange}
                        modules={quillModules}
                        formats={quillFormats}
                        placeholder="Escribe el contenido de la noticia aquí..."
                        className="h-64"
                      />
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg p-8">
                {formData.category && (
                  <div className="inline-block bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded mb-4">
                    {formData.category}
                  </div>
                )}
                <h1 className="text-4xl font-black text-gray-900 mb-4 mt-0">{formData.title || "Sin título"}</h1>
                <p className="text-gray-600 text-lg mb-6">{formData.description || "Sin descripción"}</p>
                {formData.image && (
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                )}
                <div 
                  className="quill-content prose prose-slate max-w-none"
                  dangerouslySetInnerHTML={{ __html: formData.content || "<p><em>No hay contenido para mostrar</em></p>" }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
