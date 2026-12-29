import{r as f,R as e}from"./iframe-Cvb-7qmV.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CFsgkZps.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-5C_LEdbX.js";import{C as k}from"./ComposedChart-CgejK_xq.js";import{X as K}from"./XAxis-D3zxez8J.js";import{L as v}from"./Legend-DphZAXuk.js";import{B as a}from"./Bar-CGWFJC7R.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B1H2il2N.js";import"./get-DkFe6FfX.js";import"./Label-4jteheQD.js";import"./Text-BEyNjL1l.js";import"./ZIndexLayer-CUVWB4SS.js";import"./index-BcnPUqUK.js";import"./index-BdgYbvtw.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Pifz1nkw.js";import"./redux-toolkit.esm-sqfWwUEV.js";import"./zoomAnimationRegistry-BgGeg-EW.js";import"./renderedTicksSlice-CFwhKV3Q.js";import"./index-BdWepkKW.js";import"./index-BmcFgcvE.js";import"./axisSelectors-ClBiNkeQ.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CUkEc8pA.js";import"./tags-1ets24TJ.js";import"./Layer-B96gTxtW.js";import"./types-BzGiUGqG.js";import"./getTicks-DVTZ12z2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CgJnzxEa.js";import"./index-9vcxrw3z.js";import"./fillDefinitions-Cwkhc3dw.js";import"./CartesianChart-BD4PIoFF.js";import"./chartDataContext-faYvzpBu.js";import"./CategoricalChart-DPCeU0Bt.js";import"./Symbols-CUYWH5BT.js";import"./symbol-Dx197Z3K.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-vh27zNGZ.js";import"./Rectangle-UcuHrf-k.js";import"./useAnimationId-DcVKBMHE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DkaIF8Tc.js";import"./tooltipContext-CUpq7ece.js";import"./ErrorBarContext-Bbwc4Ati.js";import"./activeRowSelectors-CIswhbhz.js";import"./activeStyles-CziqO8X6.js";import"./SetGraphicalItem-5Mgj02sM.js";import"./getZIndexFromUnknown-D3j_9Blx.js";import"./useEffectiveDataKey-CfnHfOlZ.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
