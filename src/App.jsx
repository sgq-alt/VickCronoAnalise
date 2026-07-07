import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// --- ICONOGRAFIA SVG ROBUSTA E PERSONALIZADA ---
const ClockIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const TrendingUpIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const ListChecksIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M13 6h9M13 12h9M13 18h9M3 6.5L4.5 8 8 4.5M3 12.5l1.5 1.5L8 10.5M3 18.5l1.5 1.5L8 16.5" />
  </svg>
);

const PlusCircleIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);

const Trash2Icon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const DownloadIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const PrinterIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

const CloudLightningIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 8.58" />
    <polyline points="13 11 9 17 12 17 11 23 15 17 12 17" />
  </svg>
);

const InfoIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const CheckIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const Loader2Icon = ({ className }) => (
  <svg
    className={`animate-spin ${className}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="2" x2="12" y2="6" />
    <line x1="12" y1="18" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="6" y2="12" />
    <line x1="18" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
  </svg>
);

const AlertTriangleIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const BriefcaseIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const FolderPlusIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    <line x1="12" y1="11" x2="12" y2="17" />
    <line x1="9" y1="14" x2="15" y2="14" />
  </svg>
);

const ActivityIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);
const supabaseUrl = "https://izqdcsrdrpmhtrayuoac.supabase.co";
const supabaseAnonKey = "sb_publishable_s02cQhULFTyA - m6pfJbGPg_12qjB0dz";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function App() {
  const [syncStatus, setSyncStatus] = useState("connecting");

  // --- GERENCIADOR DE PROCESSOS ---
  const [processList, setProcessList] = useState([]);
  const [activeProcessId, setActiveProcessId] = useState("");

  // --- DADOS DO PROCESSO ATIVO ---
  const [metaData, setMetaData] = useState({
    process: "Novo Processo Têxtil",
    analyst: "",
    factory: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [rowsData, setRowsData] = useState([
    {
      id: 1,
      etapa: "Primeira etapa operacional",
      responsavel: "Operador",
      tipo: "OP",
      tempo: 0.01,
      insumos: "Ficha Técnica",
      critica: "Ponto de atenção inicial",
    },
  ]);

  const [actionsData, setActionsData] = useState([
    {
      id: 1,
      acao: "Criar plano de ação corretivo",
      setor: "Engenharia",
      responsavel: "Responsável",
      dataInicio: new Date().toISOString().split("T")[0],
      dataFim: new Date().toISOString().split("T")[0],
      status: "Não Iniciado",
    },
  ]);

  // Estados de Controle de UI
  const [modal, setModal] = useState({
    show: false,
    title: "",
    message: "",
    type: "info",
  });
  const [newProcessModal, setNewProcessModal] = useState(false);
  const [newProcessName, setNewProcessName] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // --- 1. BUSCAR A LISTA DE PROCESSOS (INDEX) ---
  const fetchProcessList = async () => {
    try {
      const { data, error } = await supabase
        .from("cronoanalises")
        .select("id, meta_data");

      if (error) throw error;

      if (data) {
        const formattedList = data.map((item) => ({
          id: item.id,
          name: item.meta_data?.process || item.id,
        }));
        setProcessList(formattedList);
        localStorage.setItem(
          "vickytex_process_list",
          JSON.stringify(formattedList)
        );

        // Define o primeiro processo como ativo se não houver um selecionado
        if (formattedList.length > 0 && !activeProcessId) {
          const cachedActive = localStorage.getItem("vickytex_active_id");
          const finalId = formattedList.some((p) => p.id === cachedActive)
            ? cachedActive
            : formattedList[0].id;
          setActiveProcessId(finalId);
        }
      }
    } catch (e) {
      console.warn(
        "Erro ao buscar lista do Supabase, utilizando cache local:",
        e
      );
      const cachedList = localStorage.getItem("vickytex_process_list");
      if (cachedList) {
        const parsedList = JSON.parse(cachedList);
        setProcessList(parsedList);
        if (parsedList.length > 0 && !activeProcessId) {
          setActiveProcessId(parsedList[0].id);
        }
      }
    }
  };

  // --- 2. BUSCAR DADOS DE UM PROCESSO ESPECÍFICO ---
  const fetchActiveProcess = async (id) => {
    if (!id) return;
    setSyncStatus("connecting");

    try {
      const { data, error } = await supabase
        .from("cronoanalises")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setMetaData(data.meta_data);
        setRowsData(data.rows_data);
        setActionsData(data.actions_data || []);
        setSyncStatus("synced");

        // Atualiza cache local
        localStorage.setItem(
          `vickytex_process_data_${id}`,
          JSON.stringify({
            id: id,
            metaData: data.meta_data,
            rowsData: data.rows_data,
            actionsData: data.actions_data,
          })
        );
      }
    } catch (e) {
      console.warn("Erro ao buscar processo, carregando do cache:", e);
      setSyncStatus("local");
      const cachedData = localStorage.getItem(`vickytex_process_data_${id}`);
      if (cachedData) {
        const parsed = JSON.parse(cachedData);
        setMetaData(parsed.metaData);
        setRowsData(parsed.rowsData);
        setActionsData(parsed.actionsData || []);
      }
    }
  };

  // Inicialização geral do sistema
  useEffect(() => {
    fetchProcessList();

    // Inscreve-se para escutar alterações da tabela em tempo real para sincronizar múltiplos dispositivos
    const listChannel = supabase
      .channel("public:cronoanalises")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "cronoanalises" },
        () => {
          fetchProcessList();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(listChannel);
    };
  }, []);

  // Monitora a troca de processo selecionado
  useEffect(() => {
    if (activeProcessId) {
      fetchActiveProcess(activeProcessId);
      localStorage.setItem("vickytex_active_id", activeProcessId);
    }
  }, [activeProcessId]);

  // Sincroniza em tempo real alterações feitas na tela para o banco Supabase
  useEffect(() => {
    if (!activeProcessId) return;

    // Conecta um escutador em tempo real para as mudanças deste registro específico
    const dataChannel = supabase
      .channel(`active-process-${activeProcessId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "cronoanalises",
          filter: `id=eq.${activeProcessId}`,
        },
        (payload) => {
          // Atualiza a tela se outra pessoa modificou o mesmo registro
          if (payload.new && syncStatus !== "saving") {
            setMetaData(payload.new.meta_data);
            setRowsData(payload.new.rows_data);
            setActionsData(payload.new.actions_data || []);
            setSyncStatus("synced");
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(dataChannel);
    };
  }, [activeProcessId, syncStatus]);

  // --- SALVAMENTO AUTOMÁTICO (AUTO-SAVE) INTEGRADO ---
  const saveData = async (
    currentMeta,
    currentRows,
    currentActions,
    targetId
  ) => {
    const activeId = targetId || activeProcessId;
    if (!activeId) return;

    setSyncStatus("saving");
    const actionsToSave = currentActions || actionsData;

    // Cache local imediato para resiliência offline do chão de fábrica
    try {
      localStorage.setItem(
        `vickytex_process_data_${activeId}`,
        JSON.stringify({
          id: activeId,
          metaData: currentMeta,
          rowsData: currentRows,
          actionsData: actionsToSave,
        })
      );
      localStorage.setItem("vickytex_active_id", activeId);
    } catch (e) {
      console.warn(e);
    }

    // Persistência no PostgreSQL do Supabase (Upsert automático)
    try {
      const { error } = await supabase.from("cronoanalises").upsert({
        id: activeId,
        meta_data: currentMeta,
        rows_data: currentRows,
        actions_data: actionsToSave,
        updated_at: new Date().toISOString(),
      });

      if (error) throw error;
      setSyncStatus("synced");
    } catch (error) {
      console.error("Erro de sincronização Supabase:", error);
      setSyncStatus("local");
    }
  };

  // --- CRIAR NOVO MAPEAMENTO ---
  const handleCreateNewProcess = async (e) => {
    e.preventDefault();
    if (!newProcessName.trim()) {
      showModal(
        "Nome Inválido",
        "Por favor, defina um título para o mapeamento.",
        "warning"
      );
      return;
    }

    const newId = `processo_${Date.now()}`;
    const cleanMeta = {
      process: newProcessName.trim(),
      analyst: metaData.analyst || "",
      factory: "",
      date: new Date().toISOString().split("T")[0],
    };
    const cleanRows = [
      {
        id: 1,
        etapa: "Conferência inicial de grade",
        responsavel: "Revisor",
        tipo: "IP",
        tempo: 0.01,
        insumos: "Ficha Técnica",
        critica: "Verificar qualidade geral",
      },
    ];
    const cleanActions = [
      {
        id: 1,
        acao: "Ação corretiva preventiva para início do fluxo",
        setor: "Engenharia",
        responsavel: metaData.analyst || "Analista",
        dataInicio: new Date().toISOString().split("T")[0],
        dataFim: new Date().toISOString().split("T")[0],
        status: "Não Iniciado",
      },
    ];

    try {
      const { error } = await supabase.from("cronoanalises").insert({
        id: newId,
        meta_data: cleanMeta,
        rows_data: cleanRows,
        actions_data: cleanActions,
      });

      if (error) throw error;

      const updatedList = [
        ...processList,
        { id: newId, name: cleanMeta.process },
      ];
      setProcessList(updatedList);
      setActiveProcessId(newId);
      setMetaData(cleanMeta);
      setRowsData(cleanRows);
      setActionsData(cleanActions);
      setNewProcessModal(false);
      setNewProcessName("");

      localStorage.setItem(
        "vickytex_process_list",
        JSON.stringify(updatedList)
      );
      localStorage.setItem("vickytex_active_id", newId);

      showModal(
        "Mapeamento Criado",
        `"${cleanMeta.process}" foi inicializado com sucesso no Supabase.`,
        "success"
      );
    } catch (e) {
      console.error(e);
      showModal(
        "Erro ao criar",
        "Não foi possível cadastrar o novo mapeamento no servidor.",
        "warning"
      );
    }
  };

  // --- EXCLUSÃO COMPLETA DE UM MAPEAMENTO ---
  const handleDeleteProcess = async () => {
    if (processList.length <= 1) {
      showModal(
        "Bloqueado",
        "Você deve manter ao menos um mapeamento ativo no sistema.",
        "warning"
      );
      setConfirmDelete(false);
      return;
    }

    const idToDelete = activeProcessId;
    const remainingList = processList.filter((p) => p.id !== idToDelete);
    const nextActive = remainingList[0];

    try {
      const { error } = await supabase
        .from("cronoanalises")
        .delete()
        .eq("id", idToDelete);

      if (error) throw error;

      setProcessList(remainingList);
      setActiveProcessId(nextActive.id);
      setConfirmDelete(false);

      localStorage.removeItem(`vickytex_process_data_${idToDelete}`);
      localStorage.setItem(
        "vickytex_process_list",
        JSON.stringify(remainingList)
      );

      showModal(
        "Mapeamento Excluído",
        "O processo foi removido do banco de dados com sucesso.",
        "info"
      );
    } catch (e) {
      console.error(e);
      showModal(
        "Erro ao Deletar",
        "Não foi possível excluir o registro do servidor.",
        "warning"
      );
    }
  };

  // --- CONTROLES DE CAMPOS DE INTERAÇÃO ---
  const handleMetaChange = (field, value) => {
    const updatedMeta = { ...metaData, [field]: value };
    setMetaData(updatedMeta);

    if (field === "process" && value.trim()) {
      const updatedList = processList.map((item) =>
        item.id === activeProcessId ? { ...item, name: value.trim() } : item
      );
      setProcessList(updatedList);
      localStorage.setItem(
        "vickytex_process_list",
        JSON.stringify(updatedList)
      );
    }

    saveData(updatedMeta, rowsData, actionsData, activeProcessId);
  };

  const handleRowChange = (index, field, value) => {
    const updatedRows = [...rowsData];
    updatedRows[index][field] = value;
    setRowsData(updatedRows);
    saveData(metaData, updatedRows, actionsData, activeProcessId);
  };

  const handleActionChange = (index, field, value) => {
    const updatedActions = [...actionsData];
    updatedActions[index][field] = value;
    setActionsData(updatedActions);
    saveData(metaData, rowsData, updatedActions, activeProcessId);
  };

  // --- OPERAÇÕES DA TABELA DE CRONOANÁLISE ---
  const addRow = () => {
    const nextId =
      rowsData.length > 0 ? Math.max(...rowsData.map((r) => r.id)) + 1 : 1;
    const newRow = {
      id: nextId,
      etapa: "",
      responsavel: "",
      tipo: "OP",
      tempo: 0.0,
      insumos: "",
      critica: "",
    };
    const updatedRows = [...rowsData, newRow];
    setRowsData(updatedRows);
    saveData(metaData, updatedRows, actionsData, activeProcessId);
  };

  const removeRow = (index) => {
    const updatedRows = [...rowsData];
    updatedRows.splice(index, 1);
    updatedRows.forEach((row, i) => (row.id = i + 1));
    setRowsData(updatedRows);
    saveData(metaData, updatedRows, actionsData, activeProcessId);
  };

  // --- OPERAÇÕES DO PLANO DE AÇÃO ---
  const addAction = () => {
    const nextId =
      actionsData.length > 0
        ? Math.max(...actionsData.map((a) => a.id)) + 1
        : 1;
    const newAction = {
      id: nextId,
      acao: "",
      setor: "",
      responsavel: "",
      dataInicio: new Date().toISOString().split("T")[0],
      dataFim: new Date().toISOString().split("T")[0],
      status: "Não Iniciado",
    };
    const updatedActions = [...actionsData, newAction];
    setActionsData(updatedActions);
    saveData(metaData, rowsData, updatedActions, activeProcessId);
  };

  const removeAction = (index) => {
    const updatedActions = [...actionsData];
    updatedActions.splice(index, 1);
    updatedActions.forEach((act, i) => (act.id = i + 1));
    setActionsData(updatedActions);
    saveData(metaData, rowsData, updatedActions, activeProcessId);
  };

  const executeClearSheet = () => {
    const emptyRow = [
      {
        id: 1,
        etapa: "",
        responsavel: "",
        tipo: "OP",
        tempo: 0.0,
        insumos: "",
        critica: "",
      },
    ];
    const emptyAction = [
      {
        id: 1,
        acao: "",
        setor: "",
        responsavel: "",
        dataInicio: new Date().toISOString().split("T")[0],
        dataFim: new Date().toISOString().split("T")[0],
        status: "Não Iniciado",
      },
    ];
    setRowsData(emptyRow);
    setActionsData(emptyAction);
    setConfirmClear(false);
    saveData(metaData, emptyRow, emptyAction, activeProcessId);
    showModal(
      "Tabela Limpa",
      "O fluxo e o plano de ação foram resetados.",
      "info"
    );
  };

  // --- CÁLCULO DE MÉTRICAS LEAN ---
  const calculateMetrics = () => {
    let totalTime = 0;
    let opTime = 0;
    const totalSteps = rowsData.length;

    rowsData.forEach((row) => {
      const rowTempo = parseFloat(row.tempo) || 0;
      totalTime += rowTempo;
      if (row.tipo === "OP") {
        opTime += rowTempo;
      }
    });

    const valueAddedPercent =
      totalTime > 0 ? ((opTime / totalTime) * 100).toFixed(1) : "0.0";
    const totalMinutes = (totalTime * 60).toFixed(2);

    return {
      totalTime:
        totalTime.toLocaleString("pt-PT", {
          minimumFractionDigits: 4,
          maximumFractionDigits: 4,
        }) + "h",
      totalMinutes: totalMinutes + " min",
      valueAddedPercent: valueAddedPercent + "%",
      totalSteps,
    };
  };

  const metrics = calculateMetrics();

  // --- EXPORTAR PARA EXCEL ---
  const exportToCSV = () => {
    if (
      rowsData.length === 0 ||
      (rowsData.length === 1 && rowsData[0].etapa === "")
    ) {
      showModal(
        "Exportação Vazia",
        "Preencha pelo menos uma linha para realizar a exportação.",
        "warning"
      );
      return;
    }

    const processName = metaData.process || "Mapeamento_Processo";
    const analyst = metaData.analyst || "Nao_Identificado";
    const factory = metaData.factory || "Geral";
    const date = metaData.date || "Sem_Data";

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";

    csvContent += `=========================================================================\r\n`;
    csvContent += `VICKYTEX S.A. - RELATORIO INTEGRADO DE CRONOANALISE E PLANO DE ACAO\r\n`;
    csvContent += `=========================================================================\r\n`;
    csvContent += `PROCESSO:;${processName}\r\n`;
    csvContent += `ANALISTA DE PROCESSOS:;${analyst}\r\n`;
    csvContent += `FACCAO / POSTO DE TRABALHO:;${factory}\r\n`;
    csvContent += `DATA DO MAPEAMENTO:;${date}\r\n`;
    csvContent += `-------------------------------------------------------------------------\r\n`;

    csvContent += `QUADRO DE METRICAS OPERACIONAIS (KPIs):\r\n`;
    csvContent += `TEMPO DE CICLO TOTAL:;${metrics.totalTime} (ou ${metrics.totalMinutes})\r\n`;
    csvContent += `EFICIENCIA LEAN (AGREGA VALOR - OP):;${metrics.valueAddedPercent}\r\n`;
    csvContent += `TOTAL DE OPERACOES MAPEADAS:;${metrics.totalSteps}\r\n`;
    csvContent += `=========================================================================\r\n\r\n`;

    csvContent += `1. CRONOANALISE - MAPEAMENTO DE TEMPOS DE CAMPO\r\n`;
    csvContent +=
      "ID;Etapa / Operacao do Processo;Executor / Posto;Classificacao Lean;Tempo de Ciclo (horas);Materiais / Insumos;Ponto Critico de Qualidade e Desvio\r\n";

    rowsData.forEach((row) => {
      const etapaClean = (row.etapa || "").replace(/;/g, ",").trim();
      const respClean = (row.responsavel || "").replace(/;/g, ",").trim();
      const insumosClean = (row.insumos || "").replace(/;/g, ",").trim();
      const criticaClean = (row.critica || "").replace(/;/g, ",").trim();
      const formattedTempo =
        typeof row.tempo === "number"
          ? row.tempo.toFixed(4).replace(".", ",")
          : "0,0000";

      csvContent += `${row.id};"${etapaClean}";"${respClean}";"${row.tipo}";${formattedTempo};"${insumosClean}";"${criticaClean}"\r\n`;
    });

    csvContent += `\r\n\r\n`;

    csvContent += `2. PLANO DE ACAO CORRETIVA (5W2H)\r\n`;
    csvContent += `ID;Acao Recomendada (O que);Setor / Faccao;Responsavel (Quem);Data de Inicio;Prazo (Ate);Status Operacional\r\n`;

    actionsData.forEach((act) => {
      const acaoClean = (act.acao || "").replace(/;/g, ",").trim();
      const setorClean = (act.setor || "").replace(/;/g, ",").trim();
      const respClean = (act.responsavel || "").replace(/;/g, ",").trim();

      csvContent += `${act.id};"${acaoClean}";"${setorClean}";"${respClean}";"${act.dataInicio}";"${act.dataFim}";"${act.status}"\r\n`;
    });

    const fileName = `${processName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "_")}_estudo_completo.csv`;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showModal(
      "Relatório de Melhoria Concluído",
      "Cronoanálise e Plano de Ação consolidados foram enviados de forma unificada para o seu arquivo Excel.",
      "success"
    );
  };

  const showModal = (title, message, type = "info") => {
    setModal({ show: true, title, message, type });
  };

  const closeModal = () => {
    setModal({ ...modal, show: false });
  };

  const handleSelectProcess = (id) => {
    if (id === activeProcessId) return;
    setActiveProcessId(id);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-800 flex flex-col font-sans">
      <style>{`
        @media print {
          body { background-color: white !important; color: black !important; }
          header, footer, .no-print { display: none !important; }
          .print-full { width: 100% !important; max-width: 100% !important; margin: 0 !important; padding: 0 !important; box-shadow: none !important; border: none !important; }
          .print-card { border: 1px solid #cbd5e1 !important; box-shadow: none !important; page-break-inside: avoid; margin-bottom: 20px !important; }
          .signature-area { display: flex !important; justify-content: space-between !important; margin-top: 50px !important; padding: 10px 40px !important; page-break-inside: avoid; }
        }
        .signature-area { display: none; }
      `}</style>

      {/* CABEÇALHO INTEGRADO COM SISTEMA DE NUVEM SEGURO */}
      <header className="bg-[#1E3A8A] text-white shadow-md border-b-4 border-[#0F766E] px-6 py-4 no-print">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg flex items-center justify-center shadow-inner">
              <svg
                className="w-8 h-8 text-[#0F766E]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
                VICKYTEX{" "}
                <span className="text-xs bg-[#0F766E] px-2 py-0.5 rounded text-teal-100 font-medium tracking-normal">
                  Supabase Cloud
                </span>
              </h1>
              <p className="text-xs text-blue-200">
                Plataforma Integrada de Cronoanálise Industrial e Planos de Ação
                5W2H
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Status de Sincronização */}
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm border ${
                syncStatus === "synced"
                  ? "bg-emerald-900/40 text-emerald-200 border-emerald-600"
                  : syncStatus === "saving"
                  ? "bg-amber-900/40 text-amber-200 border-amber-600"
                  : syncStatus === "connecting"
                  ? "bg-blue-900/40 text-blue-200 border-blue-600"
                  : "bg-slate-800 text-slate-300 border-slate-600"
              }`}
            >
              {syncStatus === "synced" && (
                <>
                  <CheckIcon className="w-4 h-4 text-emerald-400" />
                  <span>Banco Sincronizado</span>
                </>
              )}
              {syncStatus === "saving" && (
                <>
                  <Loader2Icon className="w-4 h-4 text-amber-400" />
                  <span>Salvando Alterações...</span>
                </>
              )}
              {syncStatus === "connecting" && (
                <>
                  <Loader2Icon className="w-4 h-4 text-blue-400" />
                  <span>Carregando Dados...</span>
                </>
              )}
              {syncStatus === "local" && (
                <>
                  <CloudLightningIcon className="w-4 h-4 text-rose-400" />
                  <span>Modo Offline Ativo</span>
                </>
              )}
            </div>

            <button
              onClick={() => window.print()}
              className="bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-xl font-medium text-xs transition-all flex items-center gap-1"
            >
              <PrinterIcon className="w-3.5 h-3.5" /> Imprimir Ficha
            </button>
            <button
              onClick={exportToCSV}
              className="bg-[#0F766E] hover:bg-[#0D645D] px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1 shadow-sm"
            >
              <DownloadIcon className="w-3.5 h-3.5" /> Exportar Excel
            </button>
          </div>
        </div>
      </header>

      {/* SELETOR MESTRE DE MAPEAMENTOS TÊXTEIS */}
      <div className="bg-white border-b border-slate-200 py-3 px-6 no-print shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <BriefcaseIcon className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Estudo Ativo:
            </span>
            <select
              value={activeProcessId}
              onChange={(e) => handleSelectProcess(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1 text-sm font-semibold text-slate-700 focus:ring-2 focus:ring-blue-500 w-full sm:w-[280px] cursor-pointer"
            >
              {processList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => setNewProcessModal(true)}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1"
            >
              <FolderPlusIcon className="w-4 h-4" /> Novo Fluxo
            </button>
            <button
              onClick={() => setConfirmDelete(true)}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1"
            >
              <Trash2Icon className="w-3.5 h-3.5" /> Excluir Mapeamento
            </button>
          </div>
        </div>
      </div>

      {/* PAINEL CENTRAL DE TRABALHO */}
      <main className="max-w-7xl mx-auto p-4 md:p-6 flex-1 w-full space-y-6 print-full">
        {/* FORMULÁRIO DE METADADOS DA PLANILHA */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-sm print-card">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Título do Processo Mapeado
              </label>
              <input
                type="text"
                value={metaData.process}
                onChange={(e) => handleMetaChange("process", e.target.value)}
                className="w-full bg-slate-50/70 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl px-3 py-2 text-sm font-bold text-slate-800 transition-all"
                placeholder="Ex: Costura de Camiseta Polo"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Analista de Tempos e Métodos
              </label>
              <input
                type="text"
                value={metaData.analyst}
                onChange={(e) => handleMetaChange("analyst", e.target.value)}
                className="w-full bg-slate-50/70 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition-all"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Facção / Posto Alvo
              </label>
              <input
                type="text"
                value={metaData.factory}
                onChange={(e) => handleMetaChange("factory", e.target.value)}
                className="w-full bg-slate-50/70 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition-all"
                placeholder="Identificação do local"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Data do Cronograma de Campo
              </label>
              <input
                type="date"
                value={metaData.date}
                onChange={(e) => handleMetaChange("date", e.target.value)}
                className="w-full bg-slate-50/70 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-all cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* METRICAS OPERACIONAIS EM DESTAQUE (LEAN KPIS) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-[10px] font-extrabold text-blue-500 uppercase tracking-widest mb-0.5">
                Tempo Total de Ciclo
              </p>
              <h3 className="text-xl font-black text-blue-900 tracking-tight">
                {metrics.totalTime}
              </h3>
              <p className="text-xs font-semibold text-blue-600/80">
                Convertido: {metrics.totalMinutes}
              </p>
            </div>
            <div className="bg-blue-500/10 p-3 rounded-xl text-blue-600">
              <ClockIcon className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-[10px] font-extrabold text-teal-600 uppercase tracking-widest mb-0.5">
                Eficiência Lean (VA)
              </p>
              <h3 className="text-xl font-black text-teal-900 tracking-tight">
                {metrics.valueAddedPercent}
              </h3>
              <p className="text-xs font-semibold text-teal-600/80">
                Etapas com valor agregado (OP)
              </p>
            </div>
            <div className="bg-teal-500/10 p-3 rounded-xl text-teal-600">
              <TrendingUpIcon className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest mb-0.5">
                Operações Mapeadas
              </p>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                {metrics.totalSteps} etapas
              </h3>
              <p className="text-xs font-semibold text-slate-500/80">
                Passos operacionais em linha
              </p>
            </div>
            <div className="bg-slate-500/10 p-3 rounded-xl text-blue-600">
              <ActivityIcon className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* TABELA DE CRONOANÁLISE PRINCIPAL */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-card">
          <div className="p-4 border-b border-slate-200 bg-slate-50/60 flex items-center justify-between no-print">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                <ActivityIcon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">
                1. Cronometragem e Classificação de Atividades
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmClear(true)}
                className="text-xs font-semibold text-slate-400 hover:text-rose-600 px-2.5 py-1 rounded-lg transition-all"
              >
                Limpar Tudo
              </button>
              <button
                onClick={addRow}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm transition-all"
              >
                <PlusCircleIcon className="w-4 h-4" /> Inserir Etapa
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4 w-[50px] text-center">Seq</th>
                  <th className="py-3 px-4 min-w-[280px]">
                    Etapa / Descrição do Trabalho
                  </th>
                  <th className="py-3 px-3 min-w-[160px]">Responsável</th>
                  <th className="py-3 px-3 w-[110px] text-center">Tipo Lean</th>
                  <th className="py-3 px-3 w-[130px] text-center">
                    Tempo (Horas)
                  </th>
                  <th className="py-3 px-3 min-w-[180px]">
                    Insumos / Equipamentos
                  </th>
                  <th className="py-3 px-4 min-w-[220px]">
                    Pontos Críticos e Riscos
                  </th>
                  <th className="py-3 px-3 w-[50px] text-center no-print"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {rowsData.map((row, idx) => (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50/40 group transition-colors"
                  >
                    <td className="py-2.5 px-4 font-bold text-slate-400 text-center">
                      {row.id}
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={row.etapa}
                        onChange={(e) =>
                          handleRowChange(idx, "etapa", e.target.value)
                        }
                        className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-200 focus:border-blue-500 focus:ring-0 py-1 px-1.5 rounded text-sm font-semibold text-slate-800 transition-all"
                        placeholder="Nomeie o passo operacional..."
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={row.responsavel}
                        onChange={(e) =>
                          handleRowChange(idx, "responsavel", e.target.value)
                        }
                        className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-200 focus:border-blue-500 focus:ring-0 py-1 px-1.5 rounded text-xs font-medium text-slate-600 transition-all"
                        placeholder="Cargo ou Operador"
                      />
                    </td>
                    <td className="py-2.5 px-2 text-center">
                      <select
                        value={row.tipo}
                        onChange={(e) =>
                          handleRowChange(idx, "tipo", e.target.value)
                        }
                        className={`text-[11px] font-extrabold px-2 py-1 rounded-full cursor-pointer focus:ring-2 focus:ring-blue-400 border-0 ${
                          row.tipo === "OP"
                            ? "bg-teal-50 text-teal-700"
                            : row.tipo === "TR"
                            ? "bg-amber-50 text-amber-700"
                            : row.tipo === "IP"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        <option value="OP">OP (Operação - VA)</option>
                        <option value="TR">TR (Transporte)</option>
                        <option value="IP">IP (Inspeção)</option>
                        <option value="ES">ES (Espera / Perda)</option>
                      </select>
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="number"
                        step="0.0001"
                        value={row.tempo}
                        onChange={(e) =>
                          handleRowChange(
                            idx,
                            "tempo",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-full bg-transparent border border-slate-100 hover:border-slate-200 focus:border-blue-500 text-center py-1 px-2 rounded-xl text-xs font-mono font-bold text-slate-700 transition-all"
                        placeholder="0.0000"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={row.insumos}
                        onChange={(e) =>
                          handleRowChange(idx, "insumos", e.target.value)
                        }
                        className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-200 focus:border-blue-500 focus:ring-0 py-1 px-1.5 rounded text-xs text-slate-600 transition-all"
                        placeholder="Máquinas, moldes, guias..."
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={row.critica}
                        onChange={(e) =>
                          handleRowChange(idx, "critica", e.target.value)
                        }
                        className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-200 focus:border-blue-500 focus:ring-0 py-1 px-1.5 rounded text-xs text-slate-600 font-medium transition-all"
                        placeholder="Risco de defeitos, gargalo, ergonomia..."
                      />
                    </td>
                    <td className="py-2.5 px-3 text-center no-print">
                      <button
                        onClick={() => removeRow(idx)}
                        className="p-1.5 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* TABELA PLANO DE AÇÃO CORRETIVO (5W2H) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-card">
          <div className="p-4 border-b border-slate-200 bg-slate-50/60 flex items-center justify-between no-print">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-teal-50 text-teal-600 rounded-lg">
                <ListChecksIcon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">
                2. Plano de Ação Estratégico (Tratamento de Anomalias)
              </h3>
            </div>
            <button
              onClick={addAction}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm transition-all"
            >
              <PlusCircleIcon className="w-4 h-4" /> Adicionar Ação
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4 w-[50px] text-center">Seq</th>
                  <th className="py-3 px-4 min-w-[340px]">
                    Contramedida / Ação Recomendada (O que fazer)
                  </th>
                  <th className="py-3 px-3 min-w-[160px]">Setor Vinculado</th>
                  <th className="py-3 px-3 min-w-[160px]">
                    Responsável (Quem)
                  </th>
                  <th className="py-3 px-3 w-[130px]">Início</th>
                  <th className="py-3 px-3 w-[130px]">Prazo Limite</th>
                  <th className="py-3 px-3 w-[140px] text-center">Status</th>
                  <th className="py-3 px-3 w-[50px] text-center no-print"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {actionsData.map((act, idx) => (
                  <tr
                    key={act.id}
                    className="hover:bg-slate-50/40 group transition-colors"
                  >
                    <td className="py-2.5 px-4 font-bold text-slate-400 text-center">
                      {act.id}
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={act.acao}
                        onChange={(e) =>
                          handleActionChange(idx, "acao", e.target.value)
                        }
                        className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-200 focus:border-teal-500 focus:ring-0 py-1 px-1.5 rounded text-sm font-semibold text-slate-800 transition-all"
                        placeholder="Descreva a ação de engenharia ou qualidade..."
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={act.setor}
                        onChange={(e) =>
                          handleActionChange(idx, "setor", e.target.value)
                        }
                        className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-200 focus:border-teal-500 focus:ring-0 py-1 px-1.5 rounded text-xs text-slate-600 transition-all"
                        placeholder="Área ou Facção responsável"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={act.responsavel}
                        onChange={(e) =>
                          handleActionChange(idx, "responsavel", e.target.value)
                        }
                        className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-200 focus:border-teal-500 focus:ring-0 py-1 px-1.5 rounded text-xs font-semibold text-slate-700 transition-all"
                        placeholder="Nome do líder da ação"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="date"
                        value={act.dataInicio}
                        onChange={(e) =>
                          handleActionChange(idx, "dataInicio", e.target.value)
                        }
                        className="w-full bg-transparent border border-slate-100 hover:border-slate-200 focus:border-teal-500 py-1 px-2 rounded-xl text-xs text-slate-600 transition-all cursor-pointer"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="date"
                        value={act.dataFim}
                        onChange={(e) =>
                          handleActionChange(idx, "dataFim", e.target.value)
                        }
                        className="w-full bg-transparent border border-slate-100 hover:border-slate-200 focus:border-teal-500 py-1 px-2 rounded-xl text-xs text-slate-600 transition-all cursor-pointer"
                      />
                    </td>
                    <td className="py-2.5 px-2 text-center">
                      <select
                        value={act.status}
                        onChange={(e) =>
                          handleActionChange(idx, "status", e.target.value)
                        }
                        className={`text-[11px] font-bold px-3 py-1 rounded-xl cursor-pointer focus:ring-2 focus:ring-teal-400 border border-slate-200 transition-all shadow-sm ${
                          act.status === "Concluído"
                            ? "bg-emerald-500 text-white border-transparent"
                            : act.status === "Em Andamento"
                            ? "bg-amber-400 text-slate-900 border-transparent"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <option value="Não Iniciado">⏳ Não Iniciado</option>
                        <option value="Em Andamento">⚙️ Em Andamento</option>
                        <option value="Concluído">✅ Concluído</option>
                      </select>
                    </td>
                    <td className="py-2.5 px-3 text-center no-print">
                      <button
                        onClick={() => removeAction(idx)}
                        className="p-1.5 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CAMPO DE ASSINATURA PARA A VERSÃO IMPRESSA */}
        <div className="signature-area">
          <div className="text-center w-[250px]">
            <div className="border-b border-black h-[60px] w-full" />
            <p className="text-xs font-bold mt-2">
              Analista de Tempos e Métodos
            </p>
          </div>
          <div className="text-center w-[250px]">
            <div className="border-b border-black h-[60px] w-full" />
            <p className="text-xs font-bold mt-2">
              Gerência / Supervisão Geral
            </p>
          </div>
        </div>
      </main>

      {/* FOOTER CORPORATIVO */}
      <footer className="bg-slate-900 text-slate-400 py-4 px-6 text-center text-xs mt-auto border-t border-slate-800 no-print">
        <p>
          © 2026 Vickytex S.A. Todos os direitos reservados. Engenharia de
          Processos Otimizada.
        </p>
      </footer>

      {/* --- JANELAS POPUP (MODAIS DE CONTROLE E REGRAS) --- */}

      {/* 1. MODAL DE CRIAÇÃO DE NOVO MAPEAMENTO */}
      {newProcessModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <FolderPlusIcon className="text-blue-600 w-5 h-5" /> Novo Estudo
              de Campo
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Insira o nome da peça ou da linha operacional que deseja iniciar.
            </p>
            <form onSubmit={handleCreateNewProcess} className="space-y-4">
              <input
                type="text"
                autoFocus
                placeholder="Ex: Camiseta Básica - Gola Careca"
                value={newProcessName}
                onChange={(e) => setNewProcessName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:bg-white focus:border-blue-500 transition-all"
              />
              <div className="flex gap-2 justify-end text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setNewProcessModal(false);
                    setNewProcessName("");
                  }}
                  className="px-3 py-2 rounded-xl text-slate-500 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                >
                  Criar Estudo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. MODAL DE CONFIRMAÇÃO PARA LIMPAR PLANILHA */}
      {confirmClear && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <AlertTriangleIcon className="text-amber-500 w-5 h-5" /> Resetar
              Dados
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Esta operação limpará todas as linhas da cronoanálise atual e do
              plano de ação. Deseja continuar?
            </p>
            <div className="flex gap-2 justify-end text-xs font-bold">
              <button
                onClick={() => setConfirmClear(false)}
                className="px-3 py-2 rounded-xl text-slate-500 hover:bg-slate-100"
              >
                Cancelar
              </button>
              <button
                onClick={executeClearSheet}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm"
              >
                Resetar Linhas
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. MODAL DE CONFIRMAÇÃO PARA EXCLUIR MAPEAMENTO COMPLETO */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Trash2Icon className="text-rose-600 w-5 h-5" /> Excluir
              Mapeamento?
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Você removerá este fluxo do banco de dados na nuvem
              permanentemente. Esta ação não poderá ser desfeita.
            </p>
            <div className="flex gap-2 justify-end text-xs font-bold">
              <button
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-2 rounded-xl text-slate-500 hover:bg-slate-100"
              >
                Manter Salvo
              </button>
              <button
                onClick={handleDeleteProcess}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm"
              >
                Excluir Definitivamente
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. MODAL DE NOTIFICAÇÕES (ALERTAS DO SISTEMA) */}
      {modal.show && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-2xl p-5 max-w-xs w-full shadow-xl border border-slate-100 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-10 h-10 rounded-full flex items-center justify-center mb-3">
              {modal.type === "success" && <span className="text-2xl">✅</span>}
              {modal.type === "warning" && <span className="text-2xl">⚠️</span>}
              {modal.type === "info" && <span className="text-2xl">ℹ️</span>}
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">
              {modal.title}
            </h4>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              {modal.message}
            </p>
            <button
              onClick={closeModal}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
