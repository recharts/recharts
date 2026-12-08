import{r as f,R as e}from"./iframe-C_6BDJOA.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CrfnFu3K.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DiLkWL0U.js";import{C as k}from"./ComposedChart-DoEq2iYz.js";import{X as K}from"./XAxis-gEzW0p60.js";import{L as v}from"./Legend-C6trKxL9.js";import{B as a}from"./Bar-ChW0VWSS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De88cT5C.js";import"./get-cmkoey9f.js";import"./Label-DrsLfH4m.js";import"./Text-BPlTzEdv.js";import"./ZIndexLayer-BZ9ItaCV.js";import"./index-BTkRzgzL.js";import"./index-DNbLWeIT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CgEMcRpg.js";import"./redux-toolkit.esm-DCoCIxcG.js";import"./axisSelectors-ZzaxnRG9.js";import"./diverging-COo-5mUm.js";import"./CartesianAxis-ZLZ0ToR4.js";import"./Layer-B0vt_DHR.js";import"./types-CldzI1so.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1dKL1LxD.js";import"./index-CJq-pEsS.js";import"./index-CGjq_sgr.js";import"./RechartsWrapper-CYM287mw.js";import"./index-Dw6pRj_L.js";import"./fillDefinitions-JZCbMWbG.js";import"./CartesianChart-i7Ih79-y.js";import"./chartDataContext-C_d4Ue9W.js";import"./CategoricalChart-Ba61VNO_.js";import"./Symbols-CBYUI5G4.js";import"./symbol-KpAeN-gE.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D8GVvkGQ.js";import"./uniqBy-DVJtGjsg.js";import"./iteratee-BQ1CVYB8.js";import"./isArguments-CajpvG9w.js";import"./dataEntryStyles-BvwWeU3f.js";import"./Rectangle-Dy5Me59q.js";import"./useAnimationId-Ba0--UMm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B5_sFJuT.js";import"./tooltipContext-DWLuGbz2.js";import"./ErrorBarContext-mbp79UiM.js";import"./activeStyles-DbGvNQUm.js";import"./SetGraphicalItem-BFLAM1ml.js";import"./getZIndexFromUnknown-CtApXPpf.js";import"./useEffectiveDataKey-BrdScKwN.js";import"./useZoomAwareAnimation-BXnmmtrF.js";import"./omit-CIBA9WxC.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
