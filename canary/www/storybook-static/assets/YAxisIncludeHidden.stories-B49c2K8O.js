import{r as f,R as e}from"./iframe-CocPDhRV.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D141JMDK.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CTWtPMrj.js";import{C as k}from"./ComposedChart-Bn5Y8CL_.js";import{X as K}from"./XAxis-BxTLA6YZ.js";import{L as v}from"./Legend-DRMFMB1f.js";import{B as a}from"./Bar-BJLeJQxB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-1uXrS6-a.js";import"./get-DkFe6FfX.js";import"./Label-CCE1kSlf.js";import"./Text-DoaIf7vv.js";import"./ZIndexLayer-CeEGVNNl.js";import"./index-CUPPTFrk.js";import"./index-_TuFAVUo.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Ck7mhuvb.js";import"./redux-toolkit.esm-A9wJ7wKk.js";import"./zoomAnimationRegistry-PyuO3N-a.js";import"./renderedTicksSlice-BiLwU9cf.js";import"./index-L2x6_Pra.js";import"./index-CC313Eci.js";import"./axisSelectors-ukH921Af.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-ChcaLfQk.js";import"./tags-1ets24TJ.js";import"./Layer-DidPKJ0b.js";import"./types-CjZZ-sAz.js";import"./getTicks-CF59rqEw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Dv1VfJqu.js";import"./index-BSJrL8lI.js";import"./fillDefinitions-dhgs_pBV.js";import"./CartesianChart-DdtEYs0f.js";import"./chartDataContext-CppsAYpw.js";import"./CategoricalChart-ebC7-OKb.js";import"./Symbols-DHU-BpkM.js";import"./symbol-Bk7BpuwY.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DqI9p5bV.js";import"./Rectangle-BXn1bn4B.js";import"./useAnimationId-BvzP2p5N.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DyREu9gi.js";import"./tooltipContext-D_E2gx7D.js";import"./ErrorBarContext-KpvStwZk.js";import"./activeRowSelectors-BZogau_t.js";import"./activeStyles-CnGjfdnZ.js";import"./SetGraphicalItem-Bb45b0k6.js";import"./getZIndexFromUnknown-DV5QAGHy.js";import"./useEffectiveDataKey-CMg-fH27.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
