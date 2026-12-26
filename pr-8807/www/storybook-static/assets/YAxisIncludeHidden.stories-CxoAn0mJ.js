import{r as f,R as e}from"./iframe-DPQ5UBaw.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C-tDQwHV.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DXCU_Fn3.js";import{C as k}from"./ComposedChart-BNyADgYJ.js";import{X as K}from"./XAxis-7j6Laq7S.js";import{L as v}from"./Legend-DWRgK3WS.js";import{B as a}from"./Bar-ckd5t8Jo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVX6tSIP.js";import"./get-DkFe6FfX.js";import"./Label-B4wA1PLO.js";import"./Text-D3_qv3pN.js";import"./ZIndexLayer-8dw-uoz-.js";import"./index-CO5jiiMp.js";import"./index-CqO1eV2R.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D5Puj_mL.js";import"./redux-toolkit.esm-DWEqvRBW.js";import"./axisSelectors-CX0fNggw.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BS7OnLnr.js";import"./tags-1ets24TJ.js";import"./Layer-BlfzndS4.js";import"./types-ULSKGxF_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DQnYPt9i.js";import"./index-vBNHdrgG.js";import"./index-Ca7flNpj.js";import"./RechartsWrapper-CzCS7Yar.js";import"./index-3WrUrVsC.js";import"./fillDefinitions-DVQjpH28.js";import"./CartesianChart-BjQoDz29.js";import"./chartDataContext-B7Y5R9Km.js";import"./CategoricalChart-C9_7eLkd.js";import"./Symbols-DRob8xUD.js";import"./symbol-D7ICz3LP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CtMjbwbT.js";import"./Rectangle-CDjVBko2.js";import"./useAnimationId-MG0dWfhn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-qmj-rC6u.js";import"./tooltipContext-BrmSMcHr.js";import"./ErrorBarContext-D6Sy0V8G.js";import"./activeRowSelectors-B5iOfRRu.js";import"./activeStyles-BF5tCKzr.js";import"./SetGraphicalItem-jL-IIJjM.js";import"./getZIndexFromUnknown-DVsrKrpy.js";import"./useEffectiveDataKey-DXEV7-R-.js";import"./zoomAnimationRegistry-BCiP9tmH.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
