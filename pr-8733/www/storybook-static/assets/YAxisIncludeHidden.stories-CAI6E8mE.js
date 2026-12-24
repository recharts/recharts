import{r as f,R as e}from"./iframe-CzmI0hLl.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D7GSPUuq.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-COq5pk6f.js";import{C as k}from"./ComposedChart-BdNbfjvQ.js";import{X as K}from"./XAxis-MSkpW47S.js";import{L as v}from"./Legend-CIRHe7g3.js";import{B as a}from"./Bar-BqP2vhy6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaC_RIul.js";import"./get-DkFe6FfX.js";import"./Label-B0JbmJru.js";import"./Text-BrJK9Aje.js";import"./ZIndexLayer-e8a_sAuO.js";import"./index-B-QVIPsH.js";import"./index-CV_Cz3tU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWnwIHC4.js";import"./redux-toolkit.esm-Dnk-fqd6.js";import"./axisSelectors-DA_aVUGn.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Cx7BlOcp.js";import"./tags-1ets24TJ.js";import"./Layer-CxIEpyy9.js";import"./types-yhQaf32_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CHnEVdcs.js";import"./index-CQXSC00-.js";import"./index-DBJSZKM-.js";import"./RechartsWrapper-0n_o8D1v.js";import"./index-Dj21xzkz.js";import"./fillDefinitions-BJxX2P5e.js";import"./CartesianChart-DHHiTk_R.js";import"./chartDataContext-BrdFErJC.js";import"./CategoricalChart-DjvtaV_d.js";import"./Symbols-B_G0pLlY.js";import"./symbol-DSfAHxrw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CvVwwJEj.js";import"./Rectangle-DlW5lTZ4.js";import"./useAnimationId-D4wn6DqC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DHd361Qc.js";import"./tooltipContext-D-dp1XEl.js";import"./ErrorBarContext-1TMR3c6G.js";import"./activeStyles-CPMEiR1t.js";import"./SetGraphicalItem-DOy-i4yY.js";import"./getZIndexFromUnknown-Oy_lQnHj.js";import"./useEffectiveDataKey-DuAQYPTp.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
