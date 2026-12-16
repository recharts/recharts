import{r as f,R as e}from"./iframe-BYkl-q3t.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-an66cUXK.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CIRIW5jI.js";import{C as k}from"./ComposedChart-zNvbabPr.js";import{X as K}from"./XAxis-C_NH6w_w.js";import{L as v}from"./Legend-V63yi3FW.js";import{B as a}from"./Bar-C1GLl5Q8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-sHwmlK.js";import"./get-DkFe6FfX.js";import"./Label-C1CRqp6E.js";import"./Text-3IHzhwaL.js";import"./ZIndexLayer-CDP4nt0A.js";import"./index-DNA7qG4O.js";import"./index-DrIs3gtX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DvyO_1Ms.js";import"./redux-toolkit.esm-pYAGJl3D.js";import"./axisSelectors-W_ykSXZ_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C19pPBF3.js";import"./tags-1ets24TJ.js";import"./Layer-GMws9D_8.js";import"./types-D2jXLj7X.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C5cSAYBt.js";import"./index-CmZ3MaYV.js";import"./index-D4bmVYCT.js";import"./RechartsWrapper-YI2uttr9.js";import"./index-DEGRAyTS.js";import"./fillDefinitions-BdwYBwdo.js";import"./CartesianChart-BiA0h5_n.js";import"./chartDataContext-BpgeUgn8.js";import"./CategoricalChart-CWirh4rq.js";import"./Symbols-B7riXMoP.js";import"./symbol-CU_jl2Fv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CBO4PeiP.js";import"./Rectangle-CESnJlc8.js";import"./useAnimationId-BC7UY558.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cq92URph.js";import"./tooltipContext-DwbGUM3l.js";import"./ErrorBarContext-DrV2MS2R.js";import"./activeStyles-CqK77Q75.js";import"./SetGraphicalItem-cIWILo4T.js";import"./getZIndexFromUnknown-B4yfyaMU.js";import"./useEffectiveDataKey-Dzc8yERK.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
