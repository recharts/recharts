import{r as f,R as e}from"./iframe-CAXHLAnR.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BOgN42CP.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-MJi458UF.js";import{C as k}from"./ComposedChart-DZ1vbe9C.js";import{X as K}from"./XAxis-DzR4dUHn.js";import{L as v}from"./Legend-WeM-jlTV.js";import{B as a}from"./Bar-rNTlT4U5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeeDkjTw.js";import"./get-DkFe6FfX.js";import"./Label-OIR7H3cA.js";import"./Text-C2IaCBDk.js";import"./ZIndexLayer-DLGez4wj.js";import"./index-BavGT3tO.js";import"./index-CzklEebF.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Brz1_Wtm.js";import"./redux-toolkit.esm-DhGvsB6V.js";import"./zoomAnimationRegistry-CeJPIjrG.js";import"./renderedTicksSlice-2x1vLsg8.js";import"./index-DTB358v6.js";import"./index-Vwc1S0ww.js";import"./axisSelectors-DCSXtLVW.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DNQHELfX.js";import"./tags-1ets24TJ.js";import"./Layer-C2pGoH1E.js";import"./types-IXvhTxbk.js";import"./getTicks-Di59i6-O.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C9WTjUsq.js";import"./index-b9AlV5AV.js";import"./fillDefinitions-CdA5GSSD.js";import"./CartesianChart-BpPt5egd.js";import"./chartDataContext-CJQO9LKg.js";import"./CategoricalChart-CC0x8QhB.js";import"./Symbols-CUsC7u_O.js";import"./symbol-BbGE7LWY.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BFNkFS5z.js";import"./Rectangle-DhhHGiLD.js";import"./useAnimationId-CTKUVdI3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BvV1ywGn.js";import"./tooltipContext-DEbd6kBA.js";import"./ErrorBarContext-DKoOGZ91.js";import"./activeRowSelectors-D6swYAxy.js";import"./activeStyles-C_XZtyyM.js";import"./SetGraphicalItem-D9UKuU_A.js";import"./getZIndexFromUnknown-Dsf_tUec.js";import"./useEffectiveDataKey-DYBicL4V.js";import"./combineBarPosition-CzK055Go.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
