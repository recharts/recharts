import{r as f,R as e}from"./iframe-BEdxeNR1.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D8yzzd67.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DDBiKURv.js";import{C as k}from"./ComposedChart-CbSfXqFa.js";import{X as K}from"./XAxis-CMBJ_Rr0.js";import{L as v}from"./Legend-7ij96hPt.js";import{B as a}from"./Bar-B0gvzUN2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BrVt4X75.js";import"./get-DkFe6FfX.js";import"./Label-xLdHe4lB.js";import"./Text-CySIQFSI.js";import"./ZIndexLayer-D5lpyzTQ.js";import"./index-M06gAv5l.js";import"./index-DpFcUOED.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DqPyAe7s.js";import"./redux-toolkit.esm-D5pCEbRs.js";import"./zoomAnimationRegistry-D5UhrL8B.js";import"./renderedTicksSlice-BA0vKjuw.js";import"./index-oAbr_vBu.js";import"./index-SRuVGOI3.js";import"./axisSelectors-Ci9sTi73.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CvYSAEkL.js";import"./tags-1ets24TJ.js";import"./Layer-D5dMoPtW.js";import"./types-B8fVb1M9.js";import"./getTicks-B2b4qqIR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DR57Yk_3.js";import"./index-DQdpgzOH.js";import"./fillDefinitions-CWfDHveR.js";import"./CartesianChart-BdEAOGBW.js";import"./chartDataContext-Ce7je4LC.js";import"./CategoricalChart-B2vMotsb.js";import"./Symbols-0a7M70NZ.js";import"./symbol-Ctk7xwyJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CIdvnNu_.js";import"./Rectangle-DI6nNUKp.js";import"./useAnimationId-DEI1ZO7S.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CyploL3g.js";import"./tooltipContext-DrJwaBAN.js";import"./ErrorBarContext-BSA4S9L7.js";import"./activeRowSelectors-CJC6RPIj.js";import"./activeStyles-D7tzppYN.js";import"./SetGraphicalItem-CIKMZn6-.js";import"./getZIndexFromUnknown-BQXc7sTh.js";import"./useEffectiveDataKey-Bg29oSM3.js";import"./combineBarPosition-V-kriWdL.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
